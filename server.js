const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");
require("dotenv").config();

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: {
    interval: 300,
    autoStart: true,
    params: {
      timeout: 10
    }
  }
});

// Hide polling timeout messages
bot.on("polling_error", () => {});

console.log("Telegram bot started...");

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;

  try {
    const response = await axios.post(
      process.env.FLOWISE_URL,
      {
        question: msg.text,
      }
    );

    const answer =
      response.data.text ||
      response.data.answer ||
      "No response";

    await bot.sendMessage(chatId, answer);

  } catch (error) {
    console.error("Flowise Error:", error.response?.data || error.message);

    await bot.sendMessage(
      chatId,
      "Sorry, I'm having trouble connecting to my AI service right now."
    );
  }
});