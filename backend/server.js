import express from "express";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import memberRoute from "./routes/memberRoute.js";
import projectRoute from "./routes/projectRoute.js";
import cors from "cors";

const port = process.env.PORT || 4000;

const app = express();

connectDB();

app.use(express.json());
app.use(cors());

app.use("/member", memberRoute);
app.use("/project", projectRoute);

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
