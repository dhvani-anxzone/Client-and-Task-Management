import bcrypt from "bcryptjs";
import userRepository from "../../../core/repositories/userRepo";
import { CreateUserInput, UpdateUserInput } from "../schemas/user.schema";
import { AppError } from "../../../core/error/AppError";

class UserService {

  // POST /users
  async createUser(input: CreateUserInput) {
    const existing = await userRepository.findOne({
      email: input.email,
    });

    if (existing) {
      throw new AppError("Email already in use", 409);
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = await userRepository.create({
      ...input,
      password: hashedPassword,
    });

    const { password, ...safeUser } = user.toJSON();
    return safeUser;
  }

  // GET /users
  async getAllUsers() {
    return userRepository.findAll(
      {},
      { attributes: { exclude: ["password"] } }
    );
  }

  // GET /users/:id
  async getUserById(id: string) {
    const user = await userRepository.findById(
      id,
      { attributes: { exclude: ["password"] } }
    );

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  }

  // PUT /users/:id
  async updateUser(id: string, input: UpdateUserInput) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    await userRepository.update({ id }, input);

    // fetch updated record without password
    const updated = await userRepository.findById(
      id,
      { attributes: { exclude: ["password"] } }
    );

    return updated;
  }

  // DELETE /users/:id
  async deleteUser(id: string) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("User not found", 404);
    }

    await userRepository.delete({ id }); 
    return null;
  }
}

export default new UserService();