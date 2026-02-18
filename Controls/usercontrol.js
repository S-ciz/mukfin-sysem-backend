import { User } from "../Models/User.js";

export default class UserControls {
  static async registerUser(userData) {
    try {
      let newUser = new User(userData);
      await newUser.save(); //attempt to save user

      return { success: true, data: newUser };
    } catch (error) {
      throw new Error(
        JSON.stringify({
          success: false,
          error: error.message,
        }),
      );
    }
  }

  static async deleteUser(userId) {
    try {
      let user = await User.findByIdAndDelete(userId);

      if (!user) {
        throw new Error("User with id " + userId + " is not found!");
      }
      return {
        success: true,
        message: `user with id ${userId} successfully deleted!`,
      };
    } catch (error) {
      throw new Error(JSON.stringify({ error: error.message }));
    }
  }

  static async loginUser(email, password) {
    try {
      let potentialUser = await User.find({ email: email, password: password }); // returns []
      if (potentialUser.length == 0) {
        throw new Error(
          JSON.stringify({
            success: false,
            data: null,
            message: "user does not exist",
          }),
        );
      }
      return {
        successs: true,
        data: potentialUser,
        message: "user found successfully",
      };
    } catch (error) {
      throw new Error(
        JSON.stringify({
          success: false,
          data: null,
          error: error.message,
        }),
      );
    }
  }

  static async getUserByEmail(email) {
    try {
      let users = await User.find({ email: email }); //returns []

      return { success: true, data: users };
    } catch (err) {
      throw new Error(
        JSON.stringify({
          success: false,
          data: null,
          error: err.message,
        }),
      );
    }
  }

  // Fetch all users (used by managers/HR to resolve department members)

  static async getUsers() {
    try {
      let users = await User.find();

      return {
        success: true,
        data: users,
      };
    } catch (error) {
      throw new Error(
        JSON.stringify({
          success: false,
          data: null,
          error: error.message,
        }),
      );
    }
  }
}
