import Platform from "../Platform";
import View from "../plugin_boosts/ui/View";
import ViewManager from "../plugin_boosts/ui/ViewManager";
import Common from "../plugin_boosts/utils/Common";
import Signal from "../plugin_boosts/misc/Signal";
import { UserInfo } from "../../Game/Scripts/Info";
import Net from "../plugin_boosts/misc/Net";


const { ccclass, property } = cc._decorator;

@ccclass
export default class WxRankDialog extends cc.Component {
    @property(cc.Prefab)
    listRankPrefab: cc.Prefab = null!

    first: boolean = true;

    closeSignal = new Signal();
    onShown(callback, target) {
        Net.httpGet("https://5d820f171c8ff70014ef438d.mockapi.io/1/ranking-list", async (res) => {
            let list = JSON.parse(res)
            list.push({ name: "You", level: UserInfo.level, rank: 0, isSpecial: true })
            list.sort((a, b) => b.level - a.level)
            list.forEach((data: any, i: number) => {
                if (i >= 10) { return }

                const itemNode = cc.instantiate(this.listRankPrefab);
                itemNode.parent = this.node;
                itemNode.setPosition(0, -i * 60);

                const labelName = itemNode.getChildByName("name")?.getComponent(cc.Label);
                const labelLevel = itemNode.getChildByName("level")?.getComponent(cc.Label);
                const labelRank = itemNode.getChildByName("rank")?.getComponent(cc.Label);
                if (labelName && labelLevel && labelRank) {
                    labelLevel.string = data.level
                    labelName.string = data.name;
                    labelRank.string = (i + 1).toString();
                }

                if (data.isSpecial) {
                    if (labelName) labelName.node.color = cc.Color.CYAN;
                    if (labelLevel) labelLevel.node.color = cc.Color.CYAN;
                    if (labelRank) labelRank.node.color = cc.Color.CYAN;
                }
            })
        })
    }

    start() {
    }

    // async getRanking() {
    //     const response = await fetch("https://5d820f171c8ff70014ef438d.mockapi.io/1/ranking-list");
    //     return await response.json();
    // }

    reOpen() {
        Platform.showRank();
        this.first = false;
        this.getComponent(View).hide();
        // setTimeout(() => {
        ViewManager.instance.show("wechat/WxRankDialog")
        // }, 100);
    }

    click_close() {
        Platform.hideRank();
        this.getComponent(View).hide();
        this.closeSignal.fire();
    }
}
