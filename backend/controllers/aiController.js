import { generateText } from "../config/gemini.js";
import { StudyMaterial } from "../models/StudyMaterial.js";
import { User } from "../models/user.js";

/**
 * @desc Generate study material (SMART AI VERSION)
 */
export const generateStudyMaterial = async (req, res) => {
  try {
    const { topic, type } = req.body;
    const userId = req.id;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required to generate study material.",
      });
    }

    // 🔥 STEP 1: FETCH USER CONTEXT (NEW)
    const recentHistory = await StudyMaterial.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5);

    const historyContext = recentHistory
      .map((h, i) => `${i + 1}. ${h.topic} (${h.type})`)
      .join("\n");

    // 🔥 STEP 2: BASE AI PERSONALITY (NEW)
    const basePrompt = `
You are an elite AI learning assistant.

GOALS:
- Teach effectively
- Avoid repeating same content
- Go deeper if topic was studied before

USER RECENT HISTORY:
${historyContext || "No history available"}
`;

    let typeSpecificPrompt = "";

    // ===== YOUR ORIGINAL PROMPTS (UNCHANGED) =====

    if (type === "quiz") {
      typeSpecificPrompt = `
TASK: Generate exactly 5 Multiple Choice Quiz questions on the topic: "${topic}".

RULES:
- Begin with "## Quiz: ${topic}"
- No explanation outside answer key
- 5 questions, increasing difficulty
- Each has A B C D options
- One correct answer only

## Answer Key:
Give explanation for each answer.
`;
    } else if (type === "roadmap") {
      typeSpecificPrompt = `
TASK: Generate a structured roadmap for "${topic}"

RULES:
- Begin with "## Roadmap: ${topic}"
- 3 phases (beginner → advanced)
- Each phase: 5 steps
- Clear actionable steps only
`;
    } else {
      typeSpecificPrompt = `
TASK: Generate a structured study guide for "${topic}"

RULES:
- Begin with "## Study Guide: ${topic}"
- Include:
  Overview, Core Concepts, Vocabulary, Analogy, Challenge
`;
    }

    // 🔥 STEP 3: MERGE PROMPTS (IMPORTANT)
    const finalPrompt = `
${basePrompt}

${typeSpecificPrompt}
`;

    // 🔥 STEP 4: CALL AI
    const text = await generateText(finalPrompt);

    if (!text) throw new Error("AI failed to return content.");

    // 🔥 SAVE TO DB
    const newMaterial = await StudyMaterial.create({
      userId,
      topic,
      type: type || "summary",
      content: text,
    });

    // 🔥 STEP 5: STREAK LOGIC (same as yours)
    const user = await User.findById(userId);
    if (user) {
      const now = new Date();
      const last = user.lastActivity ? new Date(user.lastActivity) : now;
      const diff = Math.abs(now - last) / 36e5;

      if (diff > 24 && diff < 48) user.streak += 1;
      else if (diff >= 48) user.streak = 1;
      else if (user.streak === 0) user.streak = 1;

      user.lastActivity = now;
      await user.save();
    }

    return res.status(200).json({
      success: true,
      message: "Study material generated successfully!",
      data: newMaterial,
    });

  } catch (error) {
    console.error("AI Generation Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error generating study material",
    });
  }
};

/**
 * @desc Get study history
 */
export const getStudyHistory = async (req, res) => {
  try {
    const history = await StudyMaterial.find({ userId: req.id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve history.",
    });
  }
};

/**
 * @desc Delete study material
 */
export const deleteStudyMaterial = async (req, res) => {
  try {
    const material = await StudyMaterial.findOneAndDelete({
      _id: req.params.id,
      userId: req.id,
    });

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Delete failed.",
    });
  }
};

/**
 * 🔥 NEW: AI INSIGHTS
 */
export const getAIInsights = async (req, res) => {
  try {
    const userId = req.id;

    const history = await StudyMaterial.find({ userId });

    if (history.length === 0) {
      return res.json({
        success: true,
        insight: "Start learning to unlock insights 🚀",
      });
    }

    const summaryCount = history.filter(h => h.type === "summary").length;
    const quizCount = history.filter(h => h.type === "quiz").length;
    const roadmapCount = history.filter(h => h.type === "roadmap").length;

    let insight = "";

    if (summaryCount > quizCount) {
      insight = "You focus more on summaries. Try quizzes to improve retention.";
    } else if (quizCount > summaryCount) {
      insight = "Great! You're testing yourself well. Keep balancing with summaries.";
    } else if (roadmapCount > 0 && history.length < 5) {
      insight = "Good start with planning. Now focus on consistent learning.";
    } else {
      insight = "Great balance! Keep going 🔥";
    }

    return res.json({
      success: true,
      insight,
    });

  } catch (error) {
    console.error("Insight Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate insights",
    });
  }
};