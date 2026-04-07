import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const router = express.Router();

const generateLessonPlan = async (data) => {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash-lite",
        });
        const prompt = `Generate 3 catchy blog titles and one short paragraph about: ${data} 
        Guidelines:
        Give response in human style not use any artificial tone.
        1. Tone: Professional
        2. Structure: Include a catchy headline, an introduction, several sub-headings (H2, H3), and a strong conclusion.
        3. Length: Approximately 100 words.
        4. SEO: Naturally incorporate the topics and related keywords to ensure the content is search-engine friendly.
        5. Value: Provide actionable insights or unique perspectives related to the topics.
        give also references links so user can be redirect to access this resources.`;
        const result = await model.generateContent({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 1000,
            },
        });
        return result.response.text();
    }
    catch (error) {
        console.error(`Gemini API Error: ${error.message}`);
        return "Sorry, I am facing some issues. Please try again later.";
    }
}


router.get('/', (req, res) => {
    try {
        res.render('content');
    } catch (error) {
        console.log(`Error Found : ${error.message}`);
    }
})

router.post('/generate-content', async (req, res) => {
    const topic = req.body.topic;
    try {
        let article = await generateLessonPlan(topic);
        res.send(article); 
    } catch (error) {
        console.error(`Error Found : ${error.message}`);
        res.status(500).send("Error generating content.");
    }
})