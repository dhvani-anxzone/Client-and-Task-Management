import { ApiResponse } from "../utils/ApiResponse";

import { AuthService } from "../services/auth.service";

import { typedController } from "../utils/typedcontroller";

import { loginSchema } from "../core/schemas/auth.schema";

export class AuthController {

  private authService: AuthService;

  constructor() {
    this.authService =
      new AuthService();
  }

  
  //  POST /auth/login
   
  login = typedController({
    body: loginSchema
  })(async (req, res) => {

    const data =
      await this.authService.login(
        req.body
      );

    return ApiResponse.success(
      res,
      data,
      "Login successful"
    );
  });

  
  //  POST /auth/logout
   
  logout = typedController({})(
    async (req, res) => {

      return ApiResponse.success(
        res,
        null,
        "Logged out successfully"
      );
    }
  );
}