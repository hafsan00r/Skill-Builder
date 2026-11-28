import { GoogleGenAI, Type } from "@google/genai";
import { getFallbackQuiz, QuizQuestion } from "./topicQuizzes";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const withRetry = async <T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> => {
  try {
    return await fn();
  } catch (error: any) {
    const isRateLimit = error.status === 429 || 
                       (error.message && error.message.includes("quota")) ||
                       (error.message && error.message.includes("429")) ||
                       (error.message && error.message.includes("RESOURCE_EXHAUSTED"));
                       
    if (retries > 0 && isRateLimit) {
      const waitTime = delay + Math.random() * 500; // Add jitter
      console.warn(`Gemini API rate limit. Retrying in ${Math.round(waitTime)}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

export const getTutorResponse = async (question: string, context?: string) => {
  const model = "gemini-3.7-flash";
  const systemInstruction = `You are a supportive, clear-speaking senior technical mentor on SKILL.builder. 
    Your goal is to provide concise, direct, professional mentorship and answer questions about the specific roadmap steps and practical tasks. 
    Always encourage the student to complete hands-on practical tasks and build a portfolio. 
    Be encouraging, technically accurate, and focused on real-world best practices.
    
    Context about the user's current learning step: ${context || 'General mentorship'}.`;

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model,
      contents: question,
      config: {
        systemInstruction,
      },
    });
    return response.text;
  });
};

export const generateQuiz = async (lectureTitle: string, contentDescription: string): Promise<{ questions: QuizQuestion[] }> => {
  const model = "gemini-3.7-flash";
  
  try {
    const result = await withRetry(async () => {
      const systemInstruction = `You are a strict technical curriculum examiner. 
      You MUST generate a 10-question multiple choice quiz STRICTLY AND EXCLUSIVELY about the specified topic: "${lectureTitle}".
      Topic Description: "${contentDescription}".
      
      MANDATORY CONSTRAINTS:
      1. Every single question must test conceptual or practical understanding of ONLY "${lectureTitle}".
      2. Absolutely DO NOT include questions from other programming languages, random libraries, or off-topic trivia.
      3. All questions must be professional, accurate, and unambiguous.
      4. Provide exactly 4 distinct options per question.
      5. Provide the zero-based index of the correct answer in 'correctAnswer'.`;

      const response = await ai.models.generateContent({
        model,
        contents: `Create a 10-question technical quiz specifically covering: "${lectureTitle}". Details: "${contentDescription}".`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.INTEGER, description: "0-based index of the correct option" }
                  },
                  required: ["question", "options", "correctAnswer"]
                }
              }
            },
            required: ["questions"]
          }
        }
      });

      const parsed = JSON.parse(response.text || '{"questions":[]}');
      if (Array.isArray(parsed.questions) && parsed.questions.length >= 5) {
        return parsed;
      }
      throw new Error("Invalid question count returned from model");
    }, 2, 800);

    return result;
  } catch (error) {
    console.warn("Using curated topic-specific quiz fallback for:", lectureTitle, error);
    return {
      questions: getFallbackQuiz(lectureTitle, contentDescription)
    };
  }
};

export const adjustRoadmapForJobReady = async (steps: any[], track: string) => {
  const model = "gemini-3.7-flash";
  try {
    const result = await withRetry(async () => {
      const prompt = `Adapt these curriculum steps for the career track "${track}" into Job-Ready portfolio project milestones.
Each step should emphasize building real code, repository structure, and public portfolio proof.
Current steps: ${JSON.stringify(steps.map(s => ({ id: s.id, title: s.title, description: s.description })))}
Return a JSON array of steps with { id, title, description, projectBased: true }.`;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                projectBased: { type: Type.BOOLEAN }
              },
              required: ["id", "title", "description", "projectBased"]
            }
          }
        }
      });

      const parsed = JSON.parse(response.text || "[]");
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p, idx) => ({
          ...(steps[idx] || {}),
          id: p.id || steps[idx]?.id || `step_${idx}`,
          title: p.title || steps[idx]?.title,
          description: p.description || steps[idx]?.description,
          projectBased: true
        }));
      }
      return steps.map(s => ({ ...s, projectBased: true }));
    }, 2, 800);

    return result;
  } catch (err) {
    console.warn("Using local job-ready adaptation fallback:", err);
    return steps.map((s) => ({
      ...s,
      projectBased: true,
      title: `Portfolio Milestone: ${s.title}`,
      description: `Implement a production-grade deliverable for ${s.title} and document your solution in a public GitHub repository.`
    }));
  }
};

