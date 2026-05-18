import { ApiResponse } from "../../../utils/ApiResponse";
import { typedController } from "../../../utils/typedcontroller";

import scopeService from "../services/scope.service";
// import taskService from "../../Tasks/services/task.service";
import {
  createScopeSchema,
  getScopeByIdSchema,
  addScopeItemSchema,
  getScopesByMonthSchema,
} from "../schemas/scope.schema";

class ScopeController {

  
   // CREATE SCOPE POST /scopes
  create = typedController({ body: createScopeSchema.body,
  })(async (req, res) => {

    const result =
      await scopeService.createScope(req.body);

    return ApiResponse.success(
      res,
      result,
      "Scope created successfully",
      201
    );
  });
  // GET /scopes/month
  getByMonth = typedController({
    query: getScopesByMonthSchema.query,
  })(async (req, res) => {
    const result = await scopeService.getScopesByMonth(req.query.month);
 
    return ApiResponse.success(res, result, "Scopes fetched successfully");
  });
  
  //  GET SINGLE SCOPE GET /scopes/:id
   
  getOne = typedController({
    params: getScopeByIdSchema.params,
  })(async (req, res) => {

    const result =
      await scopeService.getScopeById(
        req.params.id
      );

    return ApiResponse.success(
      res,
      result,
      "Scope fetched successfully"
    );
  });

   // POST /scopes/:scopeId/items
  addItem = typedController({
    params: addScopeItemSchema.params,
    body: addScopeItemSchema.body,
  })(async (req, res) => {
    const result = await scopeService.addScopeItem(
      req.params.scopeId,
      req.body
    );
 
    return ApiResponse.success(
      res,
      result,
      "Scope item added successfully",
      201
    );
  });
  
  
 }

export default new ScopeController();