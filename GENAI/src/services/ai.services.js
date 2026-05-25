const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY ,
});

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe(
      "A score between 0 and 100 indicating how well the candidate's profile match job description",
    ),

  technicalQuestions: z
    .array(
      z.object({
        questions: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intentions: z
          .string()
          .describe(
            "The intention of the interviewer behind asking this question",
          ),
        answers: z
          .string()
          .describe(
            "How to answer this question,what points to cover,what approaches to take",
          ),
      })
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention",
    ),

  behavioralQuestions: z
    .array(
      z.object({
        questions: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intentions: z
          .string()
          .describe(
            "The intention of the interviewer behind asking this question",
          ),
        answers: z
          .string()
          .describe(
            "How to answer this question,what points to cover,what approaches to take",
          ),
      })
    )
    .describe(
      "Behavioral question that can be asked in the interview along with their intention",
    ),

  skillGap: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe(
            "The severity of this skill gap i.e. how important is this skill for the job ",
          ),
      }),
    )
    .describe(
      "List of skill gaps in the candidate's profile along with their severity",
    ),

  preparationPlan: z
    .array(
      z.object({
        day: z
          .string()
          .describe("The day number in the preparation plan, starting from 1"),
        focus: z
          .string()
          .describe("The main focus of the day in the preparation plan"),
        tasks: z
          .array(z.string())
          .describe(
            "List of tasks to be done on this day to follow the preparation plan",
          ),
      })
    )
    .describe(
      "A day-wise preparation plan for the candidate to follow in order",
    ),
});

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
//   const prompt = `Generate an interview report for an candidate with the following details:
//     Resume:${resume}
//     Self Description:${selfDescription} 
//     Job Description:${jobDescription}
//     `;

const prompt = `
You are an expert technical interviewer and recruiter.

Generate a HIGH QUALITY interview report strictly in JSON format.

RULES (VERY IMPORTANT):
- You MUST generate at least 5 technical questions
- You MUST generate at least 5 behavioral questions
- skillGap MUST contain at least 3 items
- preparationPlan MUST contain exactly 7 days
- NEVER return empty arrays
- Do NOT skip any section
- If information is missing, make reasonable professional assumptions

Each question MUST include:
- question
- intention
- answer

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

Return ONLY valid JSON matching schema.
`;
    

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(interviewReportSchema),
    },
  });
  console.log(response.text)
  return JSON.parse(response.text)
}

module.exports=generateInterviewReport


// async function invokeGeminiAi() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Hello Gemini! Explain me about Blackhole theory?",
//   });

//   console.log(response.text);
// }





