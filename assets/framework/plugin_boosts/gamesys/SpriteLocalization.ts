// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { UserInfo } from "../../../Game/Scripts/Info";
import { event } from "../utils/EventManager";

const { ccclass, property } = cc._decorator;

@ccclass("SpriteLocalization")
export default class SpriteLocalization extends cc.Component {
    // LIFE-CYCLE CALLBACKS:
    @property
    key: string = "";

    onLoad() {
        event.on("language_trigger", this.setSprite, this);
        if (this.key) {
            this.setSprite()
        }
    }

    setSprite(lang: string = UserInfo.curLanguage) {
        console.log(lang);
        const spriteName = this.key + lang
        var url = `Game/Textures/common/${spriteName}`;
        console.log(url);
        cc.loader.loadRes(url, cc.SpriteFrame, (err, spriteFrame) => {
            const sprite = this.getComponent(cc.Sprite);
            console.log(spriteFrame);
            sprite.spriteFrame = spriteFrame;
        });
    }

    start() {

    }

    // update (dt) {}
}
