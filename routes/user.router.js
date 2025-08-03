const express = require('express');
const { userRegister, userLogin } = require('../controllers/user.controllers');
const userRouter  = express.Router();


 

userRouter.post('/register', userRegister);
userRouter.post('/login', userLogin);
// userRouter.get('/observer',)



module.exports = userRouter;