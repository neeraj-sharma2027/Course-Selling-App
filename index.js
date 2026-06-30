const express = require("express");
const mongoose = require("mongoose");
const {userRouter} = require("./routes/user")
const { Router, adminRouter } = require("./routes/admin")
const {courseRouter} = require("./routes/course")
const app = express();
app.use(express.json())

app.use("/api/v1/user", userRouter);
app.use("/api/v1/course", courseRouter);
app.use("/api/v1/admin",adminRouter)

async function main(){
    ///learn about dotenv for storing string
    await mongoose.connect("mongodb+srv://neeraj2004sh_db_user:ZJF2SYhcMzxTLVoh@cluster1.p4ksvd6.mongodb.net/Course-Website")
    app.listen(3000);
    console.log("listening");
}
main();