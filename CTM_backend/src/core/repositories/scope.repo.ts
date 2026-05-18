import { Scope } from "../../models/Scope/scope.model"
import { Op, FindOptions } from "sequelize";
 import { BaseRepository } from "./BaseRepo";

class ScopeRepository extends BaseRepository<Scope> {
  constructor() {
    super(Scope);
  }
  async findPreviousMonthScope(
    clientId: string,
    month: string,
    options?: FindOptions
  ): Promise<Scope | null> {
    return this.model.findOne({
      where: {
        clientId,
        month: {
          [Op.lt]: month, // any month before current
        },
      },
      order: [["month", "DESC"]], // get latest previous
      ...options,
    });
  }
}

export default new ScopeRepository();