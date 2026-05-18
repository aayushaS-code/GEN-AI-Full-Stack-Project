const userModel = require("../models/auth.models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../models/blacklist.model");

/**
 * @name registerUserController
 * @description Register new user; expects username,email and password
 * @access public
 */
async function registerUserController(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email ||! password) {
    return res.status(400).json({
      message: "Enter the user information...",
    });
  }

  const isUserAlreadyExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExist) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  const passwordHash =await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: passwordHash,
  });

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token",token);

  return res.status(201).json({
    message: "User registered successfully.",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name loginUserController
 * @description login user;expects email and password
 * @access public
 */

async function loginUserController(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({email});

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

const isPasswordValid=await bcrypt.compare(password,user.password)

if(!isPasswordValid){
      return res.status(401).json({
        message:"Invalid credentials"
      })
}
  
  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  res.cookie("token",token);

  return res.status(200).json({
    message: "User logged in successfully...",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

/**
 * @name logoutUserController
 * @description clear token from the user cookie and add it in the blacklist
 * @access public
 */

async function logoutUserController(req, res) {
  const token = req.cookies.token;

  if (token) {
    await blacklistTokenModel.create({
      token
    });
  }

  res.clearCookie("token");

  res.status(200).json({
    message: "User logged-out successfully...",
  });
}


/**
 * @name getmeController
 * @description get the current loggedIn user details
 * @access private
 */
async function getmeController(req,res){
const user=await userModel.findById(req.user.id)

return res.status(200).json({
    message:"User details..",
    user:{
        id:user.id,
        username:user.username,
        email:user.email
    }
})

}
module.exports = { registerUserController, loginUserController ,logoutUserController,getmeController};
