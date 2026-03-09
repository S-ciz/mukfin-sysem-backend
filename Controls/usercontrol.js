import { User } from "../Models/User.js";
import bcrypt from "bcrypt";

export default class UserControls {
  static async registerUser(userData) {
    try {
      let { password } = userData;

      bcrypt.hash(
        password,
        parseInt(process.env.SALT_ROUNDS),
        async (err, hash) => {
          if (err) {
            console.error(err);
          } else {
            userData.password = hash;

            let newUser = new User(userData);
            await newUser.save(); //attempt to save user
          }
        },
      );

      return { success: true, data: userData };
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
      let potentialUser = await User.find({ email: email }); // returns []

      if (potentialUser.length == 0) {
        throw new Error(
          JSON.stringify({
            success: false,
            data: null,
            message: "user does not exist",
          }),
        );
      }
      let hash = potentialUser[0].password;

      let result = await bcrypt.compare(password, hash);

      if (!result) {
        return { success: false, data: null, message: "Incorrect password" };
      }

      return {
        success: true,
        data: potentialUser,
        message: "User found successfuly",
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

  static async updateUserAnnualLeave(user_id, newAnnual) {
    try {
      let request = await User.findById(user_id); //returns object
      if (!request) {
        throw new Error(`Request with id ${user_id} not found !`);
      }
      //update content
      request["outstanding_annual"] = newAnnual;

      let save = await request.save();
      return { success: true, data: save };
    } catch (err) {
      throw new Error(err.message);
    }
  }


  static async lastUpdated(user_id) {
    try {
      let request = await User.findById(user_id); //returns object
      if (!request) {
        throw new Error(`User with id ${user_id} not found !`);
      }
      //update content
      let now = new Date();
      let currMonth = now.getMonth();
      let currYear = now.getFullYear();
      let updateKey = `${currYear}-${currMonth}`;
      request["lastUpdated"] = updateKey;

      let save = await request.save();

      return { success: true, data: save };
    } catch (err) {
      throw new Error(err.message);
    }
  }
}
