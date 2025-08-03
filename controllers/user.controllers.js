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
  
      const refreshToken = jwt.sign(
        {
          id: isExist._id, role : isExist.role
        },
        process.env.JWT_REFRESH_TOKEN,
        { expiresIn: "7d" }
      );
      
      isExist.refreshtoken = refreshToken;
      await isExist.save();
  
      res.cookie("nextAuthAccesstoken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "None",
        maxAge: 1000 * 60 * 20,
      });
      res.cookie("nextAuthRefreshtoken", refreshToken, {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "None",
      });
  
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


// access token refresh
const observer = async (req, res) => {
  const {nextAuthAccesstoken, nextAuthRefreshtoken} = req.cookies;
  try {
    if (nextAuthAccesstoken) {
      return res.status(200).send({
        message: "authorized user",
        isAuth: true,
      });
    }
    if (!nextAuthAccesstoken && nextAuthRefreshtoken) {
      try {
        const decodeRefreshToken = jwt.verify(
          nextAuthRefreshtoken,
          process.env.JWT_REFRESH_TOKEN
        );
        const user = await User.findById(decodeRefreshToken.id);
        if (!user || user.refreshtoken !== nextAuthRefreshtoken) {
          return res.status(401).send({
            message: "unauthorized user",
            isAuth: false,
          });
        }
        const newAccessToken = jwt.sign(
          {
            id: user._id,
            email : user.email
          },
          process.env.JWT_ACCESS_TOEKN,
          { expiresIn: "20m" }
        );

        res.cookie("accesstoken", newAccessToken, {
          httpOnly: true,
          secure: false,
          sameSite: "Strict",
          maxAge: 1000 * 60 * 20,
        });
        return res.status(200).send({
          message: "authorized user",
          isAuth: true
        });
      } catch (error) {
        return res.status(404).send({
          message: "refresh token is not found",
          isAuth: false,
        });
      }
    }
    return res.status(404).send({
      message: "token is not found",
      isAuth: false,
    });
  } catch (error) {
    return res.status(500).send({
      message: "something broke!",
      isAuth: false,
    });
  }
};




// // logout user
// const userLogout = async (req, res) => {
//   const { refreshtoken } = req.cookies;
//   const userId = req.userInfo.id;
//   try {
//     if (!refreshtoken) {
//       return res.status(401).send({
//         message: "user allready logged out",
//       });
//     }
//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(404).send({
//         message: "user is not found",
//       });
//     }

//     user.refreshtoken = null;
//     await user.save();
//     res.clearCookie("accesstoken", {
//       httpOnly: true,
//       secure: false,
//       sameSite: "Strict",
//     });
//     res.clearCookie("refreshtoken", {
//       httpOnly: true,
//       secure: false,
//       sameSite: "Strict",
//     });
//     return res.status(200).send({
//       message: "user logout successful",
//       success: true,
//     });
//   } catch (error) {
//     return res.status(500).send({
//       message: "somthing broke!",
//       success: false,
//     });
//   }
// };



module.exports = {
  userRegister,
  userLogin,
  observer
};
