import express from "express";

import leaveControls from "../Controls/leavecontrol.js";
const LeaveRouter = express.Router();

// get all leave requests
LeaveRouter.get("/leaveRequest", async (req, res) => {
  try {
    let result = await leaveControls.getAllLeaveRequests();
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

//create new leave requests
LeaveRouter.post("/leaveRequest", async (req, res) => {
  try {
    const request = req.body;
    let result = await leaveControls.createLeaveRequest(request);
    res.status(201).json(result);
  } catch (err) {

    res.status(400).json({ error: err.message });
  }
});

//update leave Request
LeaveRouter.put("/leaveRequest/:id", async (req, res) => {
  try {
    let updates = req.body;
    let { id } = req.params;
    let result = await leaveControls.updateLeaveRequest(id, updates);
    res.status(200).json({ result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//get leave request by user id
LeaveRouter.get("/leaveRequest/:userId", async (req, res) => {
  try {
    let { userId } = req.params;

    let result = await leaveControls.getLeaveRequestsByUserId(userId);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ error: err });
  }
});

// get leave by department
LeaveRouter.get("/leaveRequestDepartment/:department", async (req, res) => {
  try {
    const { department } = req.params;
    let result = await leaveControls.getLeaveRequestsByDepartment(department);
    res.status(200).json(result);
  } catch (err) {
    throw new Error(err.message);
  }
});

export default LeaveRouter;
