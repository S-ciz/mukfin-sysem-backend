import { Attendance } from "../Models/Attendance.js";

export default class AttendanceControls {
  //get all attendance
  static async getAttendance() {
    try {
      let data = await Attendance.find();
      return { success: true, data: data };
    } catch (err) {
      throw new Error(err.messsage);
    }
  }

  //get attendance by userID
  static async getAttendanceByUserId(userId) {
    try {
      let attendanceList = await Attendance.find({ userId: userId }); // returns []

      return { success: true, data: attendanceList };
    } catch (error) {
      throw new Error(error.message);
    }
  }
  //get attendance by name

  static async getAttendanceByName(name) {
    try {
      let attendanceList = await Attendance.find({ name: name }); //[]

      return { success: true, data: attendanceList };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  //create attendance
  static async createAttendance(record) {
    try {
      let response = await new Attendance(record);

      await response.save();

      return { success: true, data: response };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  //update attendance
  static async updateAttendance(id, updates) {
    try {
      let potential_record = await Attendance.findById(id);

      //edit
      for (let key in updates) {
        potential_record[key] = updates[key];
      }

      let results = await potential_record.save();

      return {
        success: true,
        message: "successfuly updated record",
        data: results,
      };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  //get all attendance for today
  static async findTodayRecord(name, date) {
    try {
      let potential = await Attendance.find({ name: name, date: date }); // returns []

      return {
        success: true,
        message: "successfully received records for today",
        data: potential,
      };
    } catch (err) {
      throw new Error(err.message);
    }
  }
}
