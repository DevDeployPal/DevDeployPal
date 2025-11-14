const OpenAI = require('openai');

// Only initialize OpenAI if API key is available
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

class AIService {
  static async generateDeploymentFeedback(commitMessage, status, deployTime) {
    // Return fallback if OpenAI is not configured
    if (!openai) {
      return this.getFallbackFeedback(status);
    }
    
    try {
      const prompt = `
        Based on this deployment information:
        - Commit message: "${commitMessage}"
        - Status: ${status}
        - Deploy time: ${deployTime}
        
        Generate a brief, friendly, and slightly humorous feedback comment (max 50 words) 
        that encourages good development practices. Make it personal and helpful.
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 100,
        temperature: 0.8,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      console.error('AI Service Error:', error);
      return this.getFallbackFeedback(status);
    }
  }

  static async generateCodeMood(commitMessages) {
    // Return default if OpenAI is not configured
    if (!openai) {
      return "coding in the zone";
    }
    
    try {
      const prompt = `
        Based on these recent commit messages: ${commitMessages.join(', ')}
        
        Generate a short mood phrase (2-4 words) that captures the developer's emotional state.
        Examples: "whew, glad that's done", "feeling productive today", "debugging blues", "feature fever"
        
        Just return the mood phrase, nothing else.
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 20,
        temperature: 0.9,
      });

      return response.choices[0].message.content.trim().replace(/"/g, '');
    } catch (error) {
      console.error('AI Mood Error:', error);
      return "coding in the zone";
    }
  }

  static async generateFortuneCookie() {
    // Return default if OpenAI is not configured
    if (!openai) {
      return "Success will come to those who deploy often 🥠";
    }
    
    try {
      const prompt = `
        Generate a short, witty fortune cookie message about software deployment and development.
        Make it encouraging and slightly humorous. Max 15 words.
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 30,
        temperature: 0.9,
      });

      return response.choices[0].message.content.trim().replace(/"/g, '');
    } catch (error) {
      console.error('Fortune Cookie Error:', error);
      return "Success will come to those who deploy often 🥠";
    }
  }

  static getFallbackFeedback(status) {
    const fallbacks = {
      success: [
        "Nice work! Deploy completed successfully 🚀",
        "Smooth sailing! Another successful deployment ⛵",
        "Great job! Everything looks good 👍"
      ],
      failed: [
        "Oops! Check the logs and try again 🔍",
        "Don't worry, debugging makes you stronger 💪",
        "Every failed deploy is a learning opportunity 📚"
      ]
    };
    
    const messages = fallbacks[status] || fallbacks.success;
    return messages[Math.floor(Math.random() * messages.length)];
  }
}

module.exports = AIService;