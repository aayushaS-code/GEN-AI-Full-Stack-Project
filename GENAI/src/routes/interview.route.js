const express=require("express")
const authMiddleware=require("../middlewares/auth.middleware")
const interviewController=require("../controllers/interview.controllers")
const upload=require("../middlewares/file.middleware")


const interviewRouter=express.Router()

/**
 * @route POST api/interview
 * @description creating a new interview report based on user resume;self-description and job-description
 * @access private
 */

interviewRouter.post("/",authMiddleware.authUser,upload.single("resume"),interviewController.generateInterviewReportController)

module.exports=interviewRouter