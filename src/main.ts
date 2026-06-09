/// <reference types="@workadventure/iframe-api-typings" />

//export default {
//    run: async (metadata: any) => {
//        console.log("COUCOU", metadata);
//    }
//}
export default {
    run: async () => {

        await WA.onInit();

        WA.chat.onChatMessage(() => {
            WA.chat.sendChatMessage("こんにちは！何かお手伝いできますか？", "Bot");
        });

        // WA.controls.moveTo(320, 200);
    }
}
