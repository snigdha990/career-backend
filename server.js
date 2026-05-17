const express=require("express");
const cors=require("cors");
const connectDB=require("./db.js");
const userRouter=require("./routes/users");
const quizResultRouter = require("./routes/quizresult");
const adminRoutes = require("./routes/adminRoutes");

const app=express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }));
app.use("/api/users",userRouter);
app.use("/api/quiz-result", quizResultRouter);
app.use("/api/admin", adminRoutes);
connectDB();

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
})