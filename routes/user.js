const {Router} = require("express")
const userRouter = Router()

userRouter.post("/signup",(req,res)=>{
    res.json({
        message : "signup endpoint"
    })
});

userRouter.get("/signin",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
});

userRouter.get("/course",(req,res)=>{
    res.json({
        message: "signin purchase"
    })
})

module.exports={
    userRouter: userRouter
}