import { Task } from "../../models/tasks.model";
import { BaseRepository } from "./BaseRepo";

class TaskRepository extends BaseRepository<Task> {

  constructor() {
    super(Task);
  }

}

export default new TaskRepository();
