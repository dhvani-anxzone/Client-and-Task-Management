import { ScopeItem } from "../../models/Scope/scopeitems.model";

import { BaseRepository } from "./BaseRepo";

class ScopeItemRepository extends BaseRepository<ScopeItem> {
  constructor() {
    super(ScopeItem);
  }
}

export default new ScopeItemRepository();