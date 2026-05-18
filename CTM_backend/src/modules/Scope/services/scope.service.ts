import sequelize from "../../../config/database";

import { AppError } from "../../../core/error/AppError";

import scopeRepository from "../../../core/repositories/scope.repo";
import scopeItemRepository from "../../../core/repositories/scopeitem.repo"
import { getPreviousMonth } from "../../../utils/getPreviousMonth";

class ScopeService {

  //Create monthly scope for client
  async createScope(payload: any) {

    const transaction = await sequelize.transaction();

    try {
      const { clientId, month, items = [], repeatAll } = payload;
      //prevent duplicate scope for same month and client
      const existingScope = await scopeRepository.findOne({
          clientId,
          month,
        });

      if (existingScope) {

        throw AppError.conflict(
          "Scope already exists for this month",
          {
            clientId,
            month,
          }
        );
      }

      // Create scope
      const scope = await scopeRepository.create(
          {
            clientId,
            month,
          },
          { transaction }
        );
 let finalItems: any[] = [];

      // 1. Carry forward previous month repeat items
      const prevScope = await scopeRepository.findPreviousMonthScope(
        clientId,
        month
      );

      if (prevScope) {
        const repeatItems = await scopeItemRepository.findAll({
          scopeId: prevScope.id,
          isRepeat: true,
        });

        finalItems.push(
          ...repeatItems.map((item: any) => ({
            scopeId: scope.id,
            service: item.service,
            quantity: item.quantity,
            isRepeat: true,
          }))
        );
      }
      //2. add new items from payload
      finalItems.push(
        ...items.map((item: any) => ({
          scopeId: scope.id,
          service: item.service,
          quantity: item.quantity,
          isRepeat: repeatAll ? true : item.isRepeat ?? false,
        }))
      );

      const createdItems = await scopeItemRepository.bulkCreate(
          finalItems,
          { transaction }
        );

      await transaction.commit();

      return {
        scope,
        items: createdItems,
      };

    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }
  async getScopesByMonth(month: string) {
    const scopes = await scopeRepository.findAll(
      { month },
      {
      include: [
        { association: "client" },
        { association: "items" },
      ],
    });

     if (scopes.length > 0) {
    return scopes; 
  }
 const prevMonth = getPreviousMonth(month);

  const prevScopes = await scopeRepository.findAll(
    { month: prevMonth }
  );

  // 3. If no previous scopes → return empty
  if (prevScopes.length === 0) {
    return [];
  }

   // 4. Create scopes using EXISTING logic
  for (const prevScope of prevScopes) {
    await this.createScope({
      clientId: prevScope.clientId,
      month,
      items: [], 
    });
  }

  // 5. Fetch again
  return scopeRepository.findAll(
    { month },
    {
      include: [
        { association: "client" },
        { association: "items" },
      ],
    }
  );

  }

  //get single scope by id
  async getScopeById(id: string) {

    const scope = await scopeRepository.findById(
        id,
        {
          include: [
            {
              association: "client",
            },
            {
              association: "items",
            },
          ],
        }
      );

    if (!scope) {

      throw AppError.notFound(
        "Scope",
        id
      );
    }

    return scope;
  }

  // ADD ITEM TO SCOPE
  async addScopeItem(scopeId: string, payload: any) {
    const scope = await scopeRepository.findById(scopeId);

    if (!scope) {
      throw AppError.notFound("Scope", scopeId);
    }

    const item = await scopeItemRepository.create({
      scopeId,
      service: payload.service,
      quantity: payload.quantity,
      isRepeat: payload.isRepeat ?? false,
    });

    return item;
  }  
}

export default new ScopeService();