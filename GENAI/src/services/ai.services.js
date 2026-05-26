// const { GoogleGenAI } = require("@google/genai");
// const { z } = require("zod");
// const { zodToJsonSchema } = require("zod-to-json-schema");

// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_GENAI_API_KEY ,
// });

// const interviewReportSchema = z.object({
//   matchScore: z
//     .number()
//     .describe(
//       "A score between 0 and 100 indicating how well the candidate's profile match job description",
//     ),

//   technicalQuestions: z
//     .array(
//       z.object({
//         questions: z
//           .string()
//           .describe("The technical question can be asked in the interview"),
//         intentions: z
//           .string()
//           .describe(
//             "The intention of the interviewer behind asking this question",
//           ),
//         answers: z
//           .string()
//           .describe(
//             "How to answer this question,what points to cover,what approaches to take",
//           ),
//       })
//     )
//     .describe(
//       "Technical questions that can be asked in the interview along with their intention",
//     ),

//   behavioralQuestions: z
//     .array(
//       z.object({
//         questions: z
//           .string()
//           .describe("The technical question can be asked in the interview"),
//         intentions: z
//           .string()
//           .describe(
//             "The intention of the interviewer behind asking this question",
//           ),
//         answers: z
//           .string()
//           .describe(
//             "How to answer this question,what points to cover,what approaches to take",
//           ),
//       })
//     )
//     .describe(
//       "Behavioral question that can be asked in the interview along with their intention",
//     ),

//   skillGap: z
//     .array(
//       z.object({
//         skill: z.string().describe("The skill which the candidate is lacking"),
//         severity: z
//           .enum(["low", "medium", "high"])
//           .describe(
//             "The severity of this skill gap i.e. how important is this skill for the job ",
//           ),
//       }),
//     )
//     .describe(
//       "List of skill gaps in the candidate's profile along with their severity",
//     ),

//   preparationPlan: z
//     .array(
//       z.object({
//         day: z
//           .string()
//           .describe("The day number in the preparation plan, starting from 1"),
//         focus: z
//           .string()
//           .describe("The main focus of the day in the preparation plan"),
//         tasks: z
//           .array(z.string())
//           .describe(
//             "List of tasks to be done on this day to follow the preparation plan",
//           ),
//       })
//     )
//     .describe(
//       "A day-wise preparation plan for the candidate to follow in order",
//     ),
// });

// async function generateInterviewReport({
//   resume,
//   selfDescription,
//   jobDescription,
// }) {
// //   const prompt = `Generate an interview report for an candidate with the following details:
// //     Resume:${resume}
// //     Self Description:${selfDescription} 
// //     Job Description:${jobDescription}
// //     `;

// const prompt = `
// You are an expert technical interviewer and recruiter.

// Generate a HIGH QUALITY interview report strictly in JSON format.

// RULES (VERY IMPORTANT):
// - You MUST generate at least 5 technical questions
// - You MUST generate at least 5 behavioral questions
// - skillGap MUST contain at least 3 items
// - preparationPlan MUST contain exactly 7 days
// - NEVER return empty arrays
// - Do NOT skip any section
// - If information is missing, make reasonable professional assumptions

// Each question MUST include:
// - question
// - intention
// - answer

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}

// Return ONLY valid JSON matching schema.
// `;
    

//   const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",
//     contents: prompt,
//     config: {
//       responseMimeType: "application/json",
//       responseSchema: zodToJsonSchema(interviewReportSchema),
//     },
//   });
//   console.log(response.text)
//   return JSON.parse(response.text)
// }

// module.exports=generateInterviewReport


// async function invokeGeminiAi() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Hello Gemini! Explain me about Blackhole theory?",
//   });

//   console.log(response.text);
// }




// const { GoogleGenAI } = require("@google/genai");
// const { z } = require("zod");
// const { zodToJsonSchema } = require("zod-to-json-schema");

// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_GENAI_API_KEY,
// });

// const interviewReportSchema = z.object({
//   matchScore: z
//     .number()
//     .describe("A score between 0 and 100 indicating how well the candidate's profile matches job description"),

//   technicalQuestions: z
//     .array(
//       z.object({
//         question: z.string().describe("The technical question to be asked in the interview"),
//         intention: z.string().describe("The intention of the interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approaches to take"),
//       })
//     )
//     .describe("Technical questions that can be asked in the interview"),

//   behavioralQuestions: z
//     .array(
//       z.object({
//         question: z.string().describe("The behavioral question to be asked in the interview"),
//         intention: z.string().describe("The intention of the interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approaches to take"),
//       })
//     )
//     .describe("Behavioral questions that can be asked in the interview"),

//   skillGap: z
//     .array(
//       z.object({
//         skill: z.string().describe("The skill which the candidate is lacking"),
//         severity: z.enum(["low", "medium", "high"]).describe("How important is this skill for the job"),
//       })
//     )
//     .describe("List of skill gaps in the candidate's profile"),

//   preparationPlan: z
//     .array(
//       z.object({
//         day: z.number().describe("The day number starting from 1"),
//         focus: z.string().describe("The main focus area for this day"),
//         tasks: z.array(z.string()).describe("List of tasks to complete on this day"),
//       })
//     )
//     .describe("A 7-day preparation plan for the candidate"),
// });

// async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

//   const jsonSchema = zodToJsonSchema(interviewReportSchema, {
//     target: "openApi3",
//     $refStrategy: "none",
//   });

//   const prompt = `
// You are an expert technical interviewer and recruiter.

// Generate a HIGH QUALITY interview report strictly in JSON format.

// RULES (VERY IMPORTANT):
// - You MUST generate at least 5 technicalQuestions items
// - You MUST generate at least 5 behavioralQuestions items
// - skillGap MUST contain at least 3 items
// - preparationPlan MUST contain exactly 7 days (day 1 through 7)
// - NEVER return empty arrays
// - Do NOT skip any section

// Each item in technicalQuestions and behavioralQuestions MUST have these exact keys and should be grouped inside array of object:
//   - "question"  (the question text)
//   - "intention" (why an interviewer asks this)
//   - "answer"    (how to answer it, what points to cover)

// Each item in skillGap MUST have:
//   - "skill"
//   - "severity"  (one of: "low", "medium", "high")

// Each item in preparationPlan MUST have:
//   - "day"   (Number, e.g. 1)
//   - "focus"
//   - "tasks" (tasks should be inside array of strings)

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}

// Return ONLY valid JSON matching the schema.
// `;

//   const response = await ai.models.generateContent({
//     model: "gemini-3-flash-preview",  
//     contents: prompt,
//     config: {
//       responseMimeType: "application/json",
//       responseSchema: jsonSchema,
//     },
//   });

//   console.log(response.text);
//   return JSON.parse(response.text);
// }

// module.exports = generateInterviewReport;



const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const geminiResponseSchema = {
  type: "object",
  properties: {
    matchScore: {
      type: "number",
      description: "Score 0–100 for how well the candidate matches the job",
    },
    technicalQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question:  { type: "string" },
          intention: { type: "string" },
          answer:    { type: "string" },
        },
        required: ["question", "intention", "answer"],
      },
    },
    behavioralQuestions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          question:  { type: "string" },
          intention: { type: "string" },
          answer:    { type: "string" },
        },
        required: ["question", "intention", "answer"],
      },
    },
    skillGap: {
      type: "array",
      items: {
        type: "object",
        properties: {
          skill:    { type: "string" },
          severity: { type: "string", enum: ["low", "medium", "high"] },
        },
        required: ["skill", "severity"],
      },
    },
    preparationPlan: {
      type: "array",
      items: {
        type: "object",
        properties: {
          day:   { type: "number" },
          focus: { type: "string" },
          tasks: { type: "array", items: { type: "string" } },
        },
        required: ["day", "focus", "tasks"],
      },
    },
  },
  required: [
    "matchScore",
    "technicalQuestions",
    "behavioralQuestions",
    "skillGap",
    "preparationPlan",
  ],
};

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const prompt = `
You are an expert technical interviewer and recruiter.
Generate a complete interview report as JSON.

RULES:
- technicalQuestions: at least 5 items, each with "question", "intention", "answer"
- behavioralQuestions: at least 5 items, each with "question", "intention", "answer"
- skillGap: at least 3 items, each with "skill" and "severity" (low/medium/high)
- preparationPlan: exactly 7 items, each with "day" (number 1–7), "focus", "tasks" (string array)
- NEVER return empty arrays

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",   
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: geminiResponseSchema,  
    },
  });

  const parsed = JSON.parse(response.text);

  // console.log("AI keys returned:", Object.keys(parsed));
  // console.log("technicalQuestions[0]:", parsed.technicalQuestions?.[0]);

  return parsed;
}

module.exports = generateInterviewReport;


