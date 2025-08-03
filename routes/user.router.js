const express = require('express');
const userRouter  = express.Router();


 

userRouter.post('/register', userRegister);
userRouter.post('/login', userLogin);
// userRouter.get('/observer',)



module.exports = userRouter;