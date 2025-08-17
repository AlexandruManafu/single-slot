import { Container, Graphics, Sprite } from "pixi.js";
import { Names } from "../global/Utils";
import { SimplePoint } from "../global/Utils";
import { forEach } from "lodash";
import { gsap } from "gsap/gsap-core";

const SYM1 = Names.SYMBOL.replace("{1}", "1");
const SYM2 = Names.SYMBOL.replace("{1}", "2");
const SYM3 = Names.SYMBOL.replace("{1}", "3");
const SYM4 = Names.SYMBOL.replace("{1}", "4");
const SYM5 = Names.SYMBOL.replace("{1}", "5");
const SYM6 = Names.SYMBOL.replace("{1}", "6");

export class Symbols {

    protected reelPositions: SimplePoint[]= [
        {x: 550, y: 520}
    ]
    protected symbolAllignOffset: number = 25
    protected bottomPositon: SimplePoint = {x: 150, y: 775};
    protected symbolsMaskPosition: SimplePoint = {x: 475, y: 207};
    protected symbolsMaskSize: SimplePoint = {y: 383, x: 155};
    protected mask: Graphics;
    protected symbolHeight: number = 125;


    protected strip = [
        SYM1,SYM5,SYM1,SYM3,SYM4,SYM3,SYM2,SYM4,SYM3,SYM6,SYM3,SYM1,SYM6,SYM1,
        SYM2,SYM1,SYM2,SYM2,SYM2,SYM1,SYM2,SYM1,SYM4,SYM1,SYM3,SYM6,SYM1,SYM3,SYM2,SYM5,
        SYM3,SYM1,SYM2,SYM2,SYM2,SYM1,SYM4,SYM1,SYM4,SYM1,SYM3,SYM2,SYM4,SYM4,SYM5,SYM2,
        SYM3,SYM1,SYM1,SYM1,SYM4,SYM5,SYM2,SYM2,SYM2,SYM1,SYM5,SYM6,SYM1,SYM3,SYM4,SYM2,
        SYM5,SYM2,SYM1,SYM5,SYM1,SYM2,SYM1,SYM1,SYM1,SYM4,SYM4,SYM3,SYM3,SYM5,SYM5,SYM4,
        SYM2,SYM5,SYM2,SYM1,SYM3,SYM2,SYM3,SYM1,SYM4,SYM3,SYM4,SYM2,SYM3,SYM4,SYM1,SYM1,
        SYM1,SYM2,SYM6,SYM3,SYM2,SYM3,SYM1,SYM5
    ];

    protected symbols: Sprite[] =[] = [];
    protected spinOver = false;
    protected accelerationTween: GSAPTween;
    protected accelerationDuration: number = 0.5;
    protected highSpeedSpinDuration: number = 1.5;
    protected slamStopMinimumDuration: number = 1.5;
    protected wheelSpeed: {x: number} = {x: 5};
    protected defaultWheelSpeed = 4;
    protected highWheelSpeed = 12;
    public onSpinEndedCallback = ()=>{};

    constructor(protected assets: Map<string,any>, protected container: Container){
        //Like a raycast, when a symbpl is below reset it position
        //this.drawLine(this.bottomPositon);
        this.drawMask();
        this.addSymbols();
    }

    protected addSymbols(): void{
        for(let i = 0; i < this.reelPositions.length; i++){
            const pos = this.reelPositions[i];
            for(let j = 0; j < this.strip.length; j++){
                let positionY = this.getSymbolSpawnPosition(i, j);
                const textureId = this.strip[j];
                const symbol1 = this.assets.get(textureId);
                const sprite = new Sprite();
                sprite.texture = symbol1;
                sprite.x = pos.x; 
                sprite.y = positionY;
                sprite.anchor.set(0.5);
                sprite.label = textureId+"_"+j.toString();
                this.container.addChild(sprite);

                this.symbols.push(sprite);
            }
        }
    }

    protected drawLine(start: SimplePoint, len: number = 800){
        const rect = new Graphics();
        rect.beginFill(0xffffff); // white fill
        rect.drawRect(start.x, start.y, len, 5); // x, y, width, height
        rect.endFill();

        this.container.addChild(rect);
    }

    protected drawMask(){
        const rect = new Graphics();
        rect.beginFill(0xffffff); // white fill
        rect.drawRect(
            0, 0,
            this.symbolsMaskSize.x, this.symbolsMaskSize.y
        ); // x, y, width, height
        rect.endFill();
        rect.alpha = 0.3;
        rect.position.set(this.symbolsMaskPosition.x, this.symbolsMaskPosition.y);

        this.mask = rect;
        this.container.addChild(rect);
        this.container.mask = rect;
    }

    protected getSymbolSpawnPosition(reelId: number, symbolId){
        const pos = this.reelPositions[reelId];
        return pos.y - symbolId * this.symbolHeight;
    }

    protected removeOffscreenSymbols(): void{
        const len = this.symbols.length;
        for(let i = 0; i < len; i++){
            const symbol = this.symbols[i]
            if(symbol.y >= this.bottomPositon.y){
                symbol.y = this.getSymbolSpawnPosition(0, this.symbols.length - 1);
            }
        }
    }

    protected areSymbolsAlligned(): boolean {
        const lastSymbol = this.symbols[this.symbols.length - 1];
        return Math.floor(lastSymbol.position.y - this.symbolAllignOffset) % this.symbolHeight == 0;
    }

    public spin(): void{
        this.spinOver = false;
        this.wheelSpeed.x = this.defaultWheelSpeed;
        const speed = this.wheelSpeed;
        this.accelerationTween = gsap.to(speed, {
            x: this.highWheelSpeed,
            duration: this.accelerationDuration
        });
        const update = () => {
            forEach(this.symbols, symbol=>{
                symbol.y += speed.x;
            })
            this.removeOffscreenSymbols();
            if(this.spinOver && this.areSymbolsAlligned()){
                gsap.ticker.remove(update);
                this.onSpinEnded();
            }
        };
        gsap.ticker.add(update);
        gsap.delayedCall(this.highSpeedSpinDuration, ()=>{
            this.decelerateWheel();
        });
        gsap.delayedCall(this.accelerationDuration * 2 + this.highSpeedSpinDuration,()=>{
            this.spinOver = true;
        });
    }

    protected decelerateWheel(){
        this.accelerationTween = gsap.to(this.wheelSpeed, {
            x: this.defaultWheelSpeed,
            duration: this.accelerationDuration,
        });
    }

    public slamStop(): void {
        this.accelerationTween?.kill();
        this.decelerateWheel();
        gsap.delayedCall(this.slamStopMinimumDuration, ()=>{
            this.spinOver = true;
        })
    }

    protected onSpinEnded(): void {
        this.accelerationTween?.kill();
        this.onSpinEndedCallback();
    }

    public getVisibleSymbols(): Sprite[]{
        const maskY = this.mask.position.y
        const result = this.symbols.filter((symbol)=>{
            return symbol.y > maskY && symbol.y < maskY + this.symbolsMaskSize.y
        })

        return result;
    }
}