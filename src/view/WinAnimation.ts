import { Container, Sprite, Texture } from "pixi.js";
import { Symbols } from "./Symbols";
import { Constants, Names } from "../global/Utils";
import { SimplePoint } from "../global/Utils";
import { gsap } from "gsap/gsap-core";

export class WinAnimation {
    protected winAnimationTexture: Texture;
    protected winSymbolsCount: Map<string, SimplePoint[]> = new Map<string, SimplePoint[]>();
    protected winAnimationAlphaDefault = 0.5;
    protected sprites = [];
    protected spriteAnimationTween: GSAPTween;


    constructor(protected assets: Map<string,any>, protected container: Container, protected symbols: Symbols){
        this.winAnimationTexture = assets.get(Names.WIN_BG);
    }

    public computeWin(): void {
        this.winSymbolsCount = new Map<string, SimplePoint[]>();
        const visibleSymbols = this.symbols.getVisibleSymbols();
        console.log(visibleSymbols);
        visibleSymbols.forEach((symbol)=>{
            const symbolName = symbol.label.split("_")[0];
            let positions = this.winSymbolsCount.get(symbolName)
            if(positions){
                this.winSymbolsCount.set(symbolName, positions.concat([symbol.position]));
            } else{
                this.winSymbolsCount.set(symbolName, [symbol.position]);
            }
        });
    }

    public getWinType(): number{
        console.log(this.winSymbolsCount);
        let result: number = 0;
        this.winSymbolsCount.forEach((v)=>{
            if(v.length >= Constants.MIN_WIN) result = v.length
        });

        return result;
    }

    public playWinAnimation(): void {
        const winType = this.getWinType();
        if(winType < Constants.MIN_WIN) return;
        this.winSymbolsCount.forEach((v)=>{
            if(v.length >= Constants.MIN_WIN){
                v.forEach(positon =>{
                    const sprite = this.addWinBackground(positon);
                    this.sprites.push(sprite);
                })
            }
        });
        this.animateWinBackground();
    }

    public resetWinAnimation(): void {
        this.spriteAnimationTween?.kill();
        this.sprites.forEach((sprite)=>{
            sprite.removeFromParent();
        })
    }

    protected addWinBackground(pos: SimplePoint): Sprite{
        const sprite = new Sprite();
        sprite.texture = this.winAnimationTexture;
        sprite.x = pos.x; 
        sprite.y = pos.y;
        sprite.alpha = this.winAnimationAlphaDefault; 
        sprite.anchor.set(0.5);
        sprite.label = "WIN"
        this.container.addChildAt(sprite, 0);

        return sprite;
    }

    protected animateWinBackground(){
        this.spriteAnimationTween = gsap.to(this.sprites, {
            alpha: 0.2,
            duration: 0.75,      
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}