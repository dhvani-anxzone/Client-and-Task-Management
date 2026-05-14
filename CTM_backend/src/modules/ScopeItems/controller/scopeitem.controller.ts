import { ApiResponse } from "../../../utils/ApiResponse";
import { typedController } from "../../../utils/typedcontroller";
import scopeItemService from "../../ScopeItems/service/scopeitem.service"
import { updateScopeItemSchema } from "../../Scope/schemas/scope.schema";

class ScopeItemController {
// UPDATE SCOPE ITEM PUT /scope-items/:itemId
  
  update = typedController({
    params: updateScopeItemSchema.params,
    body: updateScopeItemSchema.body,
  })(async (req, res) => {

    const result =
      await scopeItemService.updateScopeItem(
        req.params.scopeId,
        req.params.itemId,
        req.body
      );

    return ApiResponse.success(
      res,
      result,
      "Scope item updated successfully"
    );
  });

}
export default new ScopeItemController();