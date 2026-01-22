const express = require("express");
const connectDB = require("./config/db");
const userRouter = require("./routes/user.routes");

const app = express();

app.use(express.json());
connectDB();

app.use("/api/user", userRouter);

app.listen(3000, () => {
  console.log("server is listening 3000");
});
