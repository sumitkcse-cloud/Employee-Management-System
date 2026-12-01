const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = async(userid, name, role) =>{
    const token = await jwt.sign({id:userid, user_name: name, user_role:role }, process.env.JWT_SECRET, 
        {expireIn : '1h'}) 
    return token
}

const verifyToken = async(req,res, next)=>{
const token = req.headers['authorization']?.split('')[1];
if(!token){
    res.status(403).send("Token is not Provided")
}
try{
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedToken
}
catch(err){
    res.status(401).send("Unauthorized Access .... Token is Invalid")
}
return next();
}

module.exports = {generateToken, verifyToken};