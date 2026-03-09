import express from "express";
import UserControls from "../Controls/usercontrol.js";

const userRouter = express.Router();

// GET /users
userRouter.get("/users", async (req, res) => {
  try {
    let response = await UserControls.getUsers();
    res.status(200).json(response);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /user by email
userRouter.get("/users/:email", async (req, res) => {
  try {
    const { email } = req.params;
    let response = await UserControls.getUserByEmail(email);

    res.status(200).json(response);
  } catch (err) {
    res.json(400).json({ error: err.message });
  }
});

// POST /users
userRouter.post("/users", async (req, res) => {
  try {
    const userData = req.body;
    let response = await UserControls.registerUser(userData);
    res.status(200).json({
      success: true,
      message: "successfully created new user",
      data: response,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// patch /update user annual leave
userRouter.patch("/users/:id/:leaves", async (req, res) => {
  try {
    const { id, leaves } = req.params;

    const response = await UserControls.updateUserAnnualLeave(id, leaves);
    res.status(200).json({
      success: true,
      message: "successfully updated user's annual leave",
      data: response,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// patch /update user lastUpdate leave
userRouter.patch("/lastUpdate/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const response = await UserControls.lastUpdated(id);
    res.status(200).json({
      success: true,
      message: "successfully updated user's lastUpdate",
      data: response,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

//login a user
userRouter.post("/loginUser", async (req, res) => {
  try {
    const { email, password } = req.body;

    let result = await UserControls.loginUser(email, password);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ err: error.message });
  }
});

//delete user
userRouter.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let result = await UserControls.deleteUser(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default userRouter;
