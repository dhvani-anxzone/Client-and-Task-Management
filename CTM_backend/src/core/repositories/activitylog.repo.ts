import { BaseRepository } from "./BaseRepo";
import { ActivityLog } from "../../models/activitylog.model";

class ActivityRepository extends BaseRepository<ActivityLog> {
  constructor() {
    super(ActivityLog);
  }
}

export default new ActivityRepository();