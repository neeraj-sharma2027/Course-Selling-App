const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")

function usermiddleware(req,res,next){
    const token = req.headers.token;
    const decoded = jwt.verify(token,JWT_SECRET);
    if(decoded){
        req.userId = decoded.id;
        next();
    }else{
        res.json({
            msg:"you are not signed in"
        })
    }
}

module.exports = {
    usermiddleware: usermiddleware
}