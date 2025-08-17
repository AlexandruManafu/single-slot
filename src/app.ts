import { Container } from "pixi.js";
import { Engine } from "./global/Engine";
import * as _ from 'lodash';
import { Background } from "./view/Background";
import { BalanceAndMoney } from "./view/BalanceAndMoney";
import { SpinButton } from "./view/SpinButton";
import { Balance } from "./model/Balance";
import { Symbols } from "./view/Symbols";
import { GameFlow } from "./logic/GameFlow";
import { WinAnimation } from "./view/WinAnimation";

export class Prototype {
    protected engine!: Engine;
    protected baseWidth = 2000;
    protected baseHeight = 730;

    constructor() {
        this.run();
    }

    protected run(): void {

        this.engine = Engine.getInstance({
            containerId: 'game',
            antialias: true,
            name: Prototype.name
        });
        this.engine.init(
            [
                "sprites/PLAY.png",
                "sprites/PLAY_DISABLED.png", 
                "sprites/REEL.png",
                'sprites/SYM01.png',
                'sprites/SYM02.png',
                'sprites/SYM03.png',
                'sprites/SYM04.png',
                'sprites/SYM05.png',
                'sprites/SYM06.png',
                'sprites/WIN_BG.png',
            ]
        ).then(() => {
            this.onEngineInitiFinished();
        })
    }

    protected onEngineInitiFinished(): void {
        const backgroundContainer = new Container();
        backgroundContainer.label = "backround";
        this.engine.stage.addChild(backgroundContainer);

        const balanceContainer = new Container();
        balanceContainer.label = "balance";
        this.engine.stage.addChild(balanceContainer);

        const spinContainer = new Container();
        spinContainer.label = "spin";
        this.engine.stage.addChild(spinContainer);

        const symbolsContainer = new Container();
        symbolsContainer.label = "symbols"
        this.engine.stage.addChild(symbolsContainer);

        new Background(this.engine.assets, backgroundContainer);
        const balance = new Balance();
        const balanceUI = new BalanceAndMoney(balanceContainer, balance);
        const spin = new SpinButton(this.engine.assets, spinContainer);
        const symbols = new Symbols(this.engine.assets, symbolsContainer);
        const winAnimation = new WinAnimation(this.engine.assets, symbolsContainer, symbols);
        new GameFlow(
            spin, balance, symbols, balanceUI, winAnimation
        );

        this.onResize();
    }

    public onResize(): void{
        this.engine.stage.scale.set(1);
        const newScale = this.engine.app.canvas.width / this.baseWidth
        this.engine.stage.scale.set(newScale);

        this.engine.stage.x = this.engine.app.canvas.width/ 5
    }
}

window.onload = () => {
    let prototype = new Prototype();
    window.addEventListener('resize', prototype.onResize.bind(prototype));
}