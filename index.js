// Video Gallery နှိပ်လိုက်တဲ့အခါ Category ခလုတ်တွေ ပြပေးမယ့် Code ဥပမာ
const categoryButtons = {
  reply_markup: {
    inline_keyboard: [
      [{ text: "Music Video", callback_data: "cat_music" }],
      [{ text: "Wedding Video", callback_data: "cat_wedding" }],
      [{ text: "Commercial Video", callback_data: "cat_commercial" }],
      [{ text: "Event Video", callback_data: "cat_event" }],
      [{ text: "Documentary", callback_data: "cat_documentary" }],
      [{ text: "အားလုံး", callback_data: "cat_all" }]
    ]
  }
};

// "Video Gallery" စာသား နှိပ်လိုက်တဲ့အခါ ပြန်ပို့ဖို့
bot.on("message", (msg) => {
  if (msg.text === "Video Gallery") {
    bot.sendMessage(msg.chat.id, "အမျိုးအစားရွေးချယ်ပါ။", categoryButtons);
  }
});
