import connectDatabase from "./db.js";
import express from "express";
import cors from "cors"
import "colors";

// routers
import userRouter from "./routes/userRoutes.js";
import attendanceRouter from "./routes/attendanceRoute.js";
import LeaveRouter from "./routes/leaveRoutes.js";
import chatRouter from "./routes/chatRoute.js";
import dns from "node:dns/promises"

dns.setServers(["8.8.8.8", "8.8.4.4"])

//connect to database
connectDatabase();

const app = express();
const PORT = 5000;

app.use(cors({
  origin: [process.env.CLIENT_URL],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  credentials: true
}))

app.use(express.json()); //body parser
app.use("/mukfin/api", userRouter);
app.use("/mukfin/api", attendanceRouter);
app.use("/mukfin/api", LeaveRouter)
app.use("/mukfin/api", chatRouter)

//try to connect it heres
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`.yellow.underline);
});
