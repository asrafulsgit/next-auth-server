const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");


// register user
const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isExist = await User.findOne({ email });
    if (isExist) {
    return res.status(400).send({errors : [{
        message: "email is already exist!",
        field: "email",
      }]});
    } 

      const hash = await bcrypt.hash(password, 10);
      const newUser = new User({
        name,
        email,
        password: hash,
      });
      await newUser.save();
    return  res.status(201).send({
      success : true, 
      message: "Register completed" 
    });
    
  } catch (error) {
    return  res.status(500).send({
      message: "somthing broke!",
      field: "server",
    });
  }
};

// login user
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
      const isExist = await User.findOne({ email });
      if (!isExist) {
        return res.status(404).send({ errors :[{
          message: "Invalid email",
          field: "email",
        }]});
      }
  
      const existedUser = await bcrypt.compare(password, isExist.password);
      if (!existedUser) {
        return res.status(401).send({
               message: "Wrong password!", 
               field: "password",
               success : false 
        });
      }
      const accessToken = jwt.sign(
        {
          id: isExist._id, email : isExist.email
        },
        process.env.JWT_ACCESS_TOEKN,
        { expiresIn: "20m" }
      );
  
      await isExist.save();
  
      
  
      return res.status(200).send({
        id: isExist._id,
        name: isExist.name,
        email: isExist.email,
        token: accessToken,
        message: "Logged in successfully",
        success: true,
      })
  } catch (error) {
    return  res.status(500).send({
      message: "somthing broke!",
      field: "server",
    });
  }
};

module.exports = {
  userRegister,
  userLogin
};
