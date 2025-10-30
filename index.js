const express = require("express");
const app = express();
const PORT = 3005;
const db = require("./models");
const userRouter = require("./routes/user");
const transactionRouter = require("./routes/transaction");
const transaction_detailsRouter = require("./routes/transaction_details");
const serviceRouter = require("./routes/service");
const paymentRouter = require("./routes/payment")
const memberRouter = require("./routes/member");

app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/transaction", transactionRouter);
app.use("/api/transaction_details", transaction_detailsRouter);
app.use("/api/service", serviceRouter);
app.use("/api/payment", paymentRouter);
app.use("/api/member", memberRouter);



db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server Running at http://localhost:${PORT}`);
 });
});
