import { Schema, model } from "mongoose";
import { USER_TYPES, DEPARTMENT_TYPES} from "../enums.js";

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  surname: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    unique: true,
    required: true,
  },

  userType: {
    type: String,
    enum: USER_TYPES,
    default: "employee",
    required: true,
  },
  department: {
    type: String,
    enum: DEPARTMENT_TYPES,
    default: "operations",
    required: true,
  },

  outstanding_annual: {
    type: Number,
    default: 15,
    required: false
  }
});

export const User = model("users", UserSchema);
  