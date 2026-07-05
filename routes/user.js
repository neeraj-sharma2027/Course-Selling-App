const {Router} = require("express");
const { userModel, purchaseModel, courseModel } = require("../db");
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config");
const { usermiddleware } = require("../middleware/user");
const userRouter = Router()

userRouter.post("/signup",async(req,res)=>{
    const {email,password,firstName,lastname} = req.body;
    //put inside try catch and add zod validation
    await userModel.create({
        email:email,
        password: password,
        firstName: firstName,
        lastname:lastname
    })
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

userRouter.get("/purchases",usermiddleware, async(req,res)=>{
    const userId = req.userId;
    const purchases = await purchaseModel.find({
        userId
    })

    const courseData = await courseModel.find({
        _id : {$in: purchases.map(x => x.courseId)}
    })
    res.json({
        purchases,
        courseData
    })
})

module.exports={
    userRouter: userRouter
}