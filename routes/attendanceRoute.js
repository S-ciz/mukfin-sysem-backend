import express from "express";
import AttendanceControls from "../Controls/attendancecontrol.js";
const attendanceRouter = express.Router();

attendanceRouter.get("/attendance", async (req, res) => {
  try {
    let response = await AttendanceControls.getAttendance();
    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//get attandance by userId
attendanceRouter.get("/attendance/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let response = await AttendanceControls.getAttendanceByUserId(id);

    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//get attendance by name
attendanceRouter.get("/attendanceByName/:name", async (req, res) => {
  try {
    let { name } = req.params;
    let response = await AttendanceControls.getAttendanceByName(name);

    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//get attandance for a particular name, @ particular day
attendanceRouter.get(
  "/attendanceByNameAndDate/:name/:date",
  async (req, res) => {
    try {
      let { name, date } = req.params;

      let response = await AttendanceControls.findTodayRecord(name, date);
      res.status(200).json(response);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
);

//create attendance
attendanceRouter.post("/attendance", async (req, res) => {
  try {
    let record = req.body;
    let response = await AttendanceControls.createAttendance(record);
    res.status(201).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

//update attendance

attendanceRouter.put("/attendance/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    let response = await AttendanceControls.updateAttendance(id, updates);

    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default attendanceRouter;
