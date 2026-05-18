const { Router } = require("express");
const authController = require("../controllers/auth.controllers");
const authMiddleware=require("../middlewares/auth.middleware")
const authRouter = Router();

/**
 * @route POST api/auth/register
 * @description Register a new user
 * @access public
 */

authRouter.post("/register", authController.registerUserController);

/**
 * @route POST api/auth/login
 * @description login user;along with email and password
 * @access public
 */

authRouter.post("/login", authController.loginUserController);

/**
 * @route GET api/auth/logoutUser
 * @description logout user
 * @access public
 */
authRouter.get('/logoutUser',authController.logoutUserController)

/**
 * @route GET api/auth/get-me
 * @description
 * @access private
 */
authRouter.get('/get-me',authMiddleware.authUser,authController.getmeController)

module.exports = authRouter;
