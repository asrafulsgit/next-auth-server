const express = require('express');
const { userRegister, userLogin } = require('../controllers/user.controllers');
const userRouter  = express.Router();


 

userRouter.post('/register', userRegister);
userRouter.post('/login', userLogin);


userRouter.get('/test',(req,res)=>{res.status(200).send({message : 'server side is ok'})})



module.exports = userRouter;