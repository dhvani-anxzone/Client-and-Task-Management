import clientService from "../services/client.service";
import { typedController } from "../../../utils/typedcontroller";
import { ApiResponse } from "../../../utils/ApiResponse";
import { createClientSchema, clientListQuerySchema, clientParamsSchema, updateClientSchema} from "../schemas/client.schema";



class ClientController {

  //1. CREATE CLIENTS POST /clients
    create = typedController({
    body: createClientSchema.body
  })(async (req, res) => {
    const client = await clientService.createClient(req.body, req.file);
      
    return ApiResponse.success(
      res,
      client,
      "Client created successfully",
      201
    );
  });

  

  // 2.get all clients GET /clients
  getAll = typedController({
    query: clientListQuerySchema.query
  })(async (req, res) => {
    const clients =
      await clientService.getClients(req.query);

    return ApiResponse.success(
      res,
      clients,
      "Clients fetched successfully"
    );
  });


// 3. Get one client GET /clients/:id
   getOne = typedController({
    params: clientParamsSchema.params
  })(async (req, res) => {
    const client =
      await clientService.getClientById(
        req.params.id
      );

    return ApiResponse.success(
      res,
      client,
      "Client fetched successfully"
    );
  });

  // 4. Update client PUT /clients/:id
  update = typedController(updateClientSchema)(async (req, res) => {
    const client =
      await clientService.updateClient(
        req.params.id,
        req.body,
        req.file
      );

    return ApiResponse.success(
      res,
      client,
      "Client updated successfully"
    );
  });

  // 5. Delete client DELETE /clients/:id
  delete = typedController({
    params: clientParamsSchema.params
  })(async (req, res) => {
    await clientService.deleteClient(
      req.params.id
    );

    return ApiResponse.success(
      res,
      null,
      "Client deleted successfully"
    );
  });
}


export default new ClientController();