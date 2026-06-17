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

    console.log(response.data);

    const answer =
      response.data.text ||
      response.data.answer ||
      "No response";

    bot.sendMessage(chatId, answer);

  } catch (error) {
    console.error(error.response?.data || error.message);
    bot.sendMessage(chatId, "Error connecting to Flowise");
  }
});