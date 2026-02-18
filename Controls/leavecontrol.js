import { Leave } from "../Models/Leave.js";

export default class leaveControls {
  //employee view
  static async getLeaveRequestsByUserId(userid) {
    try {
      let list_of_leaves = await Leave.find({ userId: userid }); //returns []

      return { success: true, data: list_of_leaves };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  //for manager view
  static async getLeaveRequestsByDepartment(department) {
    try {
      let leaves_by_departments = await Leave.find({ department: department }); // returns []
      return { success: true, data: leaves_by_departments };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  // for hr view
  static async getAllLeaveRequests() {
    try {
      let all_leave_requests = await Leave.find({}); // []
      return { success: true, data: all_leave_requests };
    } catch (err) {
      throw new Error(err.message);
    }
  }
  //create new leave request
  static async createLeaveRequest(request) {
    try {
      let result = await new Leave(request);
      let res = await result.save(); //save user
      return { success: true, data: res };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  //update a leave request  (manager/hr approval or rejection)
  static async updateLeaveRequest(id, updates) {
    try {
      let request = await Leave.findById(id); //returns object
      if (!request) {
        throw new Error(`Request with id ${id} not found !`);
      }
      //update content
      for (let key in updates) {
        request[key] = updates[key];
      }

      let save = await request.save();
      return { success: true, data: save };
    } catch (err) {
      throw new Error(err.message);
    }
  }
}
