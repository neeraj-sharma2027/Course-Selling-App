const { Router } = require("express")
const adminRouter = Router()
const jwt = require("jsonwebtoken")
const JWT_Admin_SECRET = "howAreYou123"
const {adminModel} = require("../db");
//jsonwebtoken,bcrypt,zod

adminRouter.post("/signup",async(req,res)=>{
    const {email,password,firstName,lastname} = req.body;
    try{
        await adminModel.create({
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

adminRouter.post("/signin",async(req,res)=>{
    const {email,password} = req.body;
    //use bcrypt login hashing 
    const admin = await adminModel.findOne({
        email:email,
        password:password
    }) //give []
    if(admin){
        const token = jwt.sign({
            id:admin._id
        },JWT_Admin_SECRET)
        //do cookie logic

        res.json({
            token: token
        })
    }else{
        res.status(403).json({
            message: "admin not found "
        })
    }
});

adminRouter.post("/preview",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
});

adminRouter.put("/preview",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
});

adminRouter.get("/preview",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
});

module.exports={
    adminRouter: adminRouter
}