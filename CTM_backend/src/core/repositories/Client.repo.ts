import { Client } from "../../models/clients.model";

import { BaseRepository } from "./BaseRepo";

class ClientRepository extends BaseRepository<Client> {
  constructor() {
    super(Client);
  }
}

export default new ClientRepository();