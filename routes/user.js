const {Router} = require("express");
const { userModel } = require("../db");
const jwt = require("jsonwebtoken")
const JWT_SECRET = "neerajbeingalone"
const userRouter = Router()

userRouter.post("/signup",async(req,res)=>{
    const {email,password,firstName,lastname} = req.body;
    try{
        await userModel.create({
            email:email,
            password: password,
            firstName: firstName,
            lastname:lastname
        })
    }catch(e){
        res.json({
            e:e
        })
    }
    res.json({
        message : "signup endpoint"
    })
});

userRouter.post("/signin",async(req,res)=>{
    const {email,password} = req.body;
    //use bcrypt login hashing 
    const user = await userModel.findOne({
        email:email,
        password:password
    }) //give []
    if(user){
        const token = jwt.sign({
            id:user._id
        },JWT_SECRET)
        //do cookie logic

        res.json({
            token: token
        })
    }else{
        res.status(403).json({
            message: "user not found "
        })
    }
});

userRouter.get("/course",(req,res)=>{
    res.json({
        message: "signin purchase"
    })
})

module.exports={
    userRouter: userRouter
}