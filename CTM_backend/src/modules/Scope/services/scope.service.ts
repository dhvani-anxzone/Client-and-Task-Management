import sequelize from "../../../config/database";

import { AppError } from "../../../core/error/AppError";

import scopeRepository from "../../../core/repositories/scope.repo";
import scopeItemRepository from "../../../core/repositories/scopeitem.repo"

class ScopeService {

  //Create monthly scope for client
  async createScope(payload: any) {

    const transaction = await sequelize.transaction();

    try {

      //prevent duplicate scope for same month and client
      const existingScope = await scopeRepository.findOne({
          clientId: payload.clientId,
          month: payload.month,
        });

      if (existingScope) {

        throw AppError.conflict(
          "Scope already exists for this month",
          {
            clientId: payload.clientId,
            month: payload.month,
          }
        );
      }

      // Create scope
      const scope = await scopeRepository.create(
          {
            clientId: payload.clientId,
            month: payload.month,
          },
          { transaction }
        );

      //create scope items
      const itemsPayload =  payload.items.map((item: any) => ({
          scopeId: scope.id,

          service: item.service,

          quantity: item.quantity,
        }));

      const items = await scopeItemRepository.bulkCreate(
          itemsPayload,
          { transaction }
        );

      await transaction.commit();

      return {
        scope,
        items,
      };

    } catch (error) {

      await transaction.rollback();

      throw error;
    }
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
}

export default new ScopeService();