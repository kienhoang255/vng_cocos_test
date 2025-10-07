const { ccclass, property } = cc._decorator;
import { UserInfo } from "../../../Game/Scripts/Info";
import { event } from "../utils/EventManager";

@ccclass('Localization')
export default class Localization extends cc.Component {
    static instance: Localization = null;
    rawText: string = null;

    onLoad() {
        Localization.instance = this;
        event.on("language_trigger", this.setLabel, this);
        if (UserInfo.languageData[UserInfo.curLanguage] == null) {
            event.on("language_get", this.setLabel, this);
        } else {
            this.setLabel()
        }
    }

    setLabel(lang: string = UserInfo.curLanguage) {
        if (!this.node) return;
        const label = this?.getComponent(cc.Label);
        if (label && UserInfo.languageData) {
            if (!this.rawText) {
                this.rawText = label.string;
            }
            label.string = UserInfo.languageData[lang][this.rawText] || this.rawText;
        }
    }

    l(text: string, ...args: any[]): string {
        if (text && args && args.length > 0) {
            console.log(args);
            text = UserInfo.languageData[UserInfo.curLanguage][text] || text;
            console.log(cc.js.formatStr(text, ...args));
            return cc.js.formatStr(text, ...args)
        }
        if (text) {
            return UserInfo.languageData[UserInfo.curLanguage][text] || text;
        }
        return text;
    }

    start() {
    }

    // update() {
    // }
}
