import { Schema, model } from "mongoose";
import {
  LEAVE_APPROVAL_TYPES,
  DEPARTMENT_TYPES,
  LEAVE_TYPES,
} from "../enums.js";

const LeaveSchema = new Schema({
  userId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
    enum: DEPARTMENT_TYPES,
  },
  leaveType: {
    type: String,
    enum: LEAVE_TYPES,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    required: true,
  },
  reason: {
    type: String,
    required: true,
  },
  managerApproval: {
    type: String,
    enum: LEAVE_APPROVAL_TYPES,
    default: "pending",
    
  },

  hrApproval: {
    type: String,
    enum: LEAVE_APPROVAL_TYPES,
    default: "pending",
  },

  status: {
    type: String,
    enum: LEAVE_APPROVAL_TYPES,
    default: "pending",
  
  },
});

export const Leave = model("leave", LeaveSchema);
