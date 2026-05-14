import bcrypt from "bcryptjs";

import { User } from "../models/users.model"
import { generateToken } from "../utils/jwt";
import { LoginInput } from "core/schemas/auth.schema";
import { AppError } from "../core/error/AppError";


export class AuthService {
 //login
  async login(
   payload: LoginInput
  ) {

    const {
      email,
      password
    } = payload;

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      throw AppError.unauthorized(
        "Invalid email or password"
      );
    }

    const isPasswordValid =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isPasswordValid) {
     throw AppError.unauthorized(
        "Invalid email or password"
      );
    }

    const token = generateToken({
       id: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      token,

      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}