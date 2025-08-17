import { Container, Text } from "pixi.js";
import { SimplePoint } from "../global/Utils";
import { Balance } from "../model/Balance";
import { Constants } from "../global/Utils";

export class BalanceAndMoney {
    protected goldenYellow = 0xFFD700

    protected balanceLabel: Text;
    protected balanceText: Text;
    protected balancePosition: SimplePoint = {x: 150, y: 700}

    protected betLabel: Text;
    protected betText: Text;
    protected betPosition: SimplePoint = {x: 850, y: 700}

    protected startCurrency = "$";
    protected endCurrency = "";

    constructor(protected container: Container, protected balance: Balance){
        [this.balanceLabel, this.balanceText] = this.addValueLabel("Balance: ", this.addCurrency(balance.money));
        [this.betLabel, this.betText] = this.addValueLabel("Bet: ", this.addCurrency(balance.bet));

        this.setLabelPosition(this.betLabel, this.betText, this.betPosition);
        this.setLabelPosition(this.balanceLabel, this.balanceText, this.balancePosition);
    }

    protected addValueLabel(labelValue: string, value: string,): Text[]{
        const label = new Text(labelValue, {
            fontFamily: 'Arial',
            fontSize: 24,
            fill: 0xffffff,
            align: 'center',
        });

        const valueText = new Text(value.toString(), {
            fontFamily: 'Arial',
            fontSize: 24,
            fill: this.goldenYellow,
            align: 'center',
        });

        this.container.addChild(label);
        this.container.addChild(valueText);

        return [label, valueText];
    }

    protected setLabelPosition(label: Text, labelValue: Text, position: SimplePoint): void{
        label.position.set(position.x, position.y);
        const valuePos = position.x + label.width;
        labelValue.position.set(valuePos, position.y); // Position next to the label
    }

    protected addCurrency(value: number){
        return this.startCurrency + value.toString() + this.endCurrency;
    }

    public updateBalance(){
        this.balanceText.text = this.addCurrency(this.balance.money);
    }

    public onWin(count: number){
        if(count < Constants.MIN_WIN) return;
        this.balance.money += count == Constants.MIN_WIN? 
            this.balance.bet * Constants.MIN_WIN_MULTIPLIER: this.balance.bet * Constants.MAX_WIN_MULTIPLIER
        this.updateBalance();
    }
}