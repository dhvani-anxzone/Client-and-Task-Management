import { User } from "../../models/users.model";
import { BaseRepository } from "./BaseRepo";

class UserRepository extends BaseRepository<User> {

  constructor() {
    super(User);
  }

}

export default new UserRepository();
