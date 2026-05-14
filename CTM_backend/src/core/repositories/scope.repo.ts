import { Scope } from "../../models/Scope/scope.model"

import { BaseRepository } from "./BaseRepo";

class ScopeRepository extends BaseRepository<Scope> {
  constructor() {
    super(Scope);
  }
}

export default new ScopeRepository();