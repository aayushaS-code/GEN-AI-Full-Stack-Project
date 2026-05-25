const mongoose = require("mongoose");

/**
 * job Description:String
 * resume:String
 * self Description:String
 *
 * matchScore:Number
 *
 * Technical questions:[{
 *                       questions:"",
 *                       intention:"",
 *                        answer:""
 *                      }]
 *
 * Behavioural questions:[{
 *                       questions:"",
 *                       intention:"",
 *                        answer:""
 *                      }]
 *
 * Skills gaps :[{
 *                    skill:"",
 *                    severity:{
 *                               type:String,
 *                               enum:["low","medium","high"]
 *                              }
 *               }]
 *
 * Preparation plan:[{
 *                    day:Number,
 *                    focus:String,
 *                    tasks:[String]
 * }]
 */

const technicalQuestionSchema = new mongoose.Schema(
  {
    questions: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intentions: {
      type: String,
      required: [true, "Intentions are required"],
    },
    answers: {
      type: String,
      required: [true, "answers are required"],
    },
  },
  {
    _id: false,
  },
);

const behavioralQuestionSchema = new mongoose.Schema(
  {
    questions: {
      type: String,
      required: [true, "Technical question is required"],
    },
    intentions: {
      type: String,
      required: [true, "Intentions are required"],
    },
    answers: {
      type: String,
      required: [true, "answers are required"],
    },
  },
  {
    _id: false,
  },
);

const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  {
    _id: false,
  },
);

const preparationPlanSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      required: [true, "Day is required"],
    },
    focus: {
      type: String,
      required: [true, "Focus is required"],
    },
    tasks: [
      {
        type: String,
        required: [true, "Tasks are required"],
      },
    ],
  },
  {
    _id: false,
  },
);

const interviewReportSchema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: [true, "Job description is required"],
    },
    resume: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGap: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
  },

  {
    timestamps: true,
  },
);

const interviewReportModel = mongoose.model(
  "interviewReport",
  interviewReportSchema,
);

module.exports = interviewReportModel;
