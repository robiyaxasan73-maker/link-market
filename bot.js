const TOKEN = "9214256720:AAGLIf_a775AsGcBD-2QmH9Gsz_8mt-YrvA"
const SITE = "https://robiyaxasan73-maker.github.io/link-market/";

if (!TOKEN) {
  throw new Error("BOT_TOKEN не установлен");
}

const API = `https://api.telegram.org/bot${TOKEN}`;

async function sendMessage(chatId, text, keyboard) {
  await fetch(`${API}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: keyboard
    })
  });
}

async function startBot() {
  let offset = 0;
  console.log("LINK MARKET BOT ONLINE");

  while (true) {
    try {
      const response = await fetch(
        `${API}/getUpdates?offset=${offset}&timeout=30`
      );

      const data = await response.json();

      if (!data.ok) {
        console.log(data.description);
        await new Promise(r => setTimeout(r, 3000));
        continue;
      }

      for (const update of data.result) {
        offset = update.update_id + 1;

        const message = update.message;
        if (!message?.text) continue;

        if (message.text === "/start") {
          await sendMessage(
            message.chat.id,
            "Добро пожаловать в LINK MARKET!\n\nВыбирай цифровые товары в нашем магазине.",
            {
              inline_keyboard: [[
                {
                  text: "ОТКРЫТЬ LINK MARKET",
                  url: SITE
                }
              ]]
            }
          );
        }
      }
    } catch (error) {
      console.log("Ошибка:", error.message);
      await new Promise(r => setTimeout(r, 3000));
    }
  }
}

startBot();
