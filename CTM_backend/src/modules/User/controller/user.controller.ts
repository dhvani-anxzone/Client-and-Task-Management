import { ApiResponse } from "../../../utils/ApiResponse";
import { typedController } from "../../../utils/typedcontroller";
import userService from "../services/user.service";
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
import { z } from "zod";

const paramsSchema = z.object({ id: z.string().uuid() });

class UserController {

  // POST /users
  create = typedController({
    body: createUserSchema,
  })(async (req, res) => {
    const user = await userService.createUser(req.body);
    return ApiResponse.success(res, user, "User created successfully", 201);
  });

  // GET /users
  getAll = typedController({})(async (req, res) => {
    const users = await userService.getAllUsers();
    return ApiResponse.success(res, users, "Users fetched successfully");
  });

  // GET /users/:id
  getOne = typedController({
    params: paramsSchema,
  })(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    return ApiResponse.success(res, user, "User fetched successfully");
  });

  // PUT /users/:id
  update = typedController({
    params: paramsSchema,
    body: updateUserSchema,
  })(async (req, res) => {
    const user = await userService.updateUser(req.params.id, req.body);
    return ApiResponse.success(res, user, "User updated successfully");
  });

  // DELETE /users/:id
  delete = typedController({
    params: paramsSchema,
  })(async (req, res) => {
    const result = await userService.deleteUser(req.params.id);
    return ApiResponse.success(res, result, "User deleted successfully");
  });
}
export default new UserController;