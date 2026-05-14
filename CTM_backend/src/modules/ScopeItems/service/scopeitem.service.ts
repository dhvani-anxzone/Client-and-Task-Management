import { AppError } from "../../../core/error/AppError";

import scopeItemRepository from "../../../core/repositories/scopeitem.repo";

import taskRepository from "../../../core/repositories/task.repo";

class ScopeItemService {

  //update scope item
  async updateScopeItem(
    scopeId: string,
    itemId: string,
    payload: any
  ) {

    const scopeItem = await scopeItemRepository.findOne({
        id: itemId,
        scopeId,
      });

    if (!scopeItem) {

      throw AppError.notFound(
        "Scope Item",
        itemId
      );
    }

    //Prevent quantity reduction below existing tasks
    if (
      payload.quantity
    ) {
      const existingTasks = await taskRepository.count({
          scopeItemId: itemId,
        });

      if (
        payload.quantity < existingTasks
      ) {

        throw AppError.conflict(
          "Quantity cannot be lower than generated tasks",
          {
            existingTasks,
            requestedQuantity:
              payload.quantity,
          }
        );
      }
    }

    await scopeItem.update(
      payload
    );

    return scopeItem;
  }
}

export default new ScopeItemService();