import { State } from "../global/Utils";
import { StateMachine } from "../global/StateMachine";
import { Balance } from "../model/Balance";
import { BalanceAndMoney } from "../view/BalanceAndMoney";
import { SpinButton } from "../view/SpinButton";
import { Symbols } from "../view/Symbols";
import { WinAnimation } from "../view/WinAnimation";

export class GameFlow{
    protected stateMachine = new StateMachine();
    constructor(
        protected spinButton: SpinButton,
        protected balance: Balance,
        protected symbols: Symbols,
        protected balanceAndMoney: BalanceAndMoney,
        protected winAnimation: WinAnimation
    ){
        this.stateMachine.debugCallback = (state)=>{
            console.log(state);
        }
        this.stateMachine.AddTransition(State.DEFAULT, State.SPIN);
        this.stateMachine.AddTransition(State.SPIN, State.WIN_ANIMATIONS);
        this.stateMachine.AddTransition(State.SPIN, State.SLAM_STOP);
        this.stateMachine.AddTransition(State.SLAM_STOP, State.WIN_ANIMATIONS);
        this.stateMachine.AddTransition(State.WIN_ANIMATIONS, State.DEFAULT);
        this.stateMachine.AddStateCallback(State.SPIN, ()=>{
            balance.money -= balance.bet;
            winAnimation.resetWinAnimation();
            balanceAndMoney.updateBalance();
            spinButton.spinningState();
            symbols.spin();
        })
        this.stateMachine.AddStateCallback(State.DEFAULT, ()=>{
            const enable = this.balance.money >= this.balance.bet;
            if(enable){
                spinButton.defaultState()
            } else{
                spinButton.disabledState();
            }
        });
        this.stateMachine.AddStateCallback(State.SLAM_STOP, ()=>{
            spinButton.disabledState();
            symbols.slamStop();
        });
        this.stateMachine.AddStateCallback(State.WIN_ANIMATIONS, ()=>{
            winAnimation.computeWin();
            const winCount = winAnimation.getWinType();
            balanceAndMoney.onWin(winCount);
            winAnimation.playWinAnimation();
            this.stateMachine.ChangeState(State.DEFAULT);
        })

        spinButton.clickCallback = ()=>{
            this.stateMachine.ChangeState(State.SLAM_STOP);
            this.stateMachine.ChangeState(State.SPIN);
        };

        symbols.onSpinEndedCallback = ()=>{
            this.stateMachine.ChangeState(State.WIN_ANIMATIONS);
        }

        this.stateMachine.ChangeState(State.DEFAULT);
    }
}