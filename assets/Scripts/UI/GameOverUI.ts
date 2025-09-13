import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameOverUI')
export class GameOverUI extends Component {
    @property(Label)
    highestScoreLabel:Label = null;
    @property(Label)
    currentScoreLabel:Label = null;
    showGameOverUI(hscore: number, cscore: number){
        this.node.active = true;
        this.highestScoreLabel.string = hscore.toString();
        this.currentScoreLabel.string = cscore.toString();
    }
}


