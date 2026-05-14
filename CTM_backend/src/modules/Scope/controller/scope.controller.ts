import { ApiResponse } from "../../../utils/ApiResponse";
import { typedController } from "../../../utils/typedcontroller";

import scopeService from "../services/scope.service";
// import taskService from "../../Tasks/services/task.service";
import {
  createScopeSchema,
  getScopeByIdSchema,
  // generateTasksSchema,
} from "../schemas/scope.schema";

class ScopeController {

  
   // CREATE SCOPE POST /scopes
  create = typedController({ body: createScopeSchema.body,
  })(async (req, res) => {

    const result =
      await scopeService.createScope(
        req.body
      );

    return ApiResponse.success(
      res,
      result,
      "Scope created successfully",
      201
    );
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

 
  
  /**
   * GENERATE TASKS
   * POST /scopes/:id/generate-tasks
   */
//   generateTasks = typedController({
//     params: generateTasksSchema.shape.params,
//   })(async (req, res) => {

//     const result =
//       await taskService.generateTasksFromScope(
//         req.params.id
//       );

//     return ApiResponse.success(
//       res,
//       result,
//       "Tasks generated successfully"
//     );
//   });
 }

export default new ScopeController();