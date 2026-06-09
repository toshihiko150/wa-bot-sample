const a = {
  run: async () => {
    await WA.onInit(), WA.chat.onChatMessage(() => {
      WA.chat.sendChatMessage("こんにちは！何かお手伝いできますか？", "Bot");
    });
  }
};
export {
  a as default
};
