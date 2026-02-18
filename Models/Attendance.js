import { Schema, model } from "mongoose";

import { DAYS_OF_THE_WEEK } from "../enums.js";

const AttendanceSchema = new Schema({
  userId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  day: {
    type: String,
    required: true,
    enum: DAYS_OF_THE_WEEK,
  },
  clockInTime: {
    type: String,
    required: true,
  },
  clockOutTime: {
    type: String,
    
  },
  clockIn: {
    type: Boolean,
    required: true,
    default: false,
  },
  clockOut: {
    type: Boolean,
    default: false,
  },
});

export const Attendance = model("attendance", AttendanceSchema);
