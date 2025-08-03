const jwt = require('jsonwebtoken');

const userAuthentication = async(req,res,next)=>{
     const {nextAuthAccesstoken} =req.cookies;
     try {
          if(!nextAuthAccesstoken){
               return res.status(404).send({
                    success : false,
                    message : 'token is not found'
               })
          }
          const verifytoken =  jwt.verify(nextAuthAccesstoken, process.env.JWT_ACCESS_TOEKN)
          req.userInfo = verifytoken;
          next();
     } catch (error) {
          return res.status(500).send({
               success : false,
               message : 'somthing broke!'
          })
     }
}

module.exports = userAuthentication ;

