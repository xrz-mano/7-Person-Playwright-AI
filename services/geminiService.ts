import { GoogleGenAI } from "@google/genai";
import { ScriptOptions } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePlayScript = async (options: ScriptOptions): Promise<string> => {
  const modelId = "gemini-2.5-flash"; // Efficient for text generation

  const prompt = `
    请你作为一位世界顶级的编剧，为一个正好由7个人演绎的团队创作一个剧本。
    
    【用户需求】
    - 题材风格：${options.genre}
    - 情感基调：${options.tone}
    - 预计时长：${options.duration}
    - 场景设定：${options.setting || "由编剧自由发挥"}
    - 额外要求：${options.customPrompt || "无"}

    【创作要求】
    1. **角色设计**：必须严格设计7个性格鲜明的角色，每个角色都必须有台词和戏份，不能有龙套。请列出角色表（包括名字、性别、性格关键词）。
    2. **剧本结构**：
       - 标题：富有创意和吸引力。
       - 剧情大纲：简短介绍故事背景（100字以内）。
       - 正文：包含详细的场景描述、舞台指示（动作、表情、灯光音效建议）和人物对白。
    3. **格式要求**：请使用清晰的Markdown格式。
       - 使用 # 作为剧本标题。
       - 使用 ## 作为主要板块（人物介绍、第一幕、第二幕等）。
       - 角色名字加粗，例如：**张三**：你好。
       - 舞台指示用斜体或括号包裹。
    4. **语言**：中文。

    请开始创作，直接输出剧本内容。
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        // High creativity but constrained by logic
        temperature: 0.8,
        topP: 0.95,
        topK: 40,
        systemInstruction: "你是一位精通舞台剧、小品、相声结构的专业编剧。你擅长群像戏创作，能够平衡7个角色的戏份，确保每个人都有出彩的时刻。",
      },
    });

    return response.text || "生成失败，请重试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("无法连接到编剧大脑，请检查网络或稍后再试。");
  }
};
