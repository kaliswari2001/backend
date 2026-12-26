const express = require("express");
require("dotenv").config();
const cors = require("cors");

const dbConnection = require("./config/dbConnection");

const userRouter = require("./routes/user.router");
const productRouter = require("./routes/product.router");
const orderRouter = require("./routes/order.router");

const app = express();

app.use(express.json());
app.use(cors());

dbConnection();

app.use("/auth", userRouter);
app.use("/products", productRouter);
app.use("/orders", orderRouter);

app.listen(process.env.port, () => {
    console.log(`server running successfully ${process.env.port}`);
});