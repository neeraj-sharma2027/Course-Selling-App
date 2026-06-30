const { Router } = require("express")
const adminRouter = Router()

adminRouter.post("/preview",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
});

adminRouter.post("/preview",(req,res)=>{
    res.json({
        message: "signup endpoint"
    })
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