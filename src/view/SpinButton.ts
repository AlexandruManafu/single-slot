import { Container, Sprite, Texture } from "pixi.js";
import { Names } from "../global/Utils";
import { SimplePoint } from "../global/Utils";

export class SpinButton {
    protected position: SimplePoint = {x: 900, y: 400};
    protected activeTexture: Texture;
    protected disabledTexture: Texture;
    protected mainSprite: Sprite;
    public clickCallback = ()=>{};

    constructor(assets: Map<string,any>, container: Container){
        this.activeTexture = assets.get(Names.PLAY);
        this.disabledTexture = assets.get(Names.PLAY_DISABLED);

        const sprite = new Sprite();
        sprite.x = this.position.x; 
        sprite.y = this.position.y;
        sprite.anchor.set(0.5);
        container.addChild(sprite);
        this.mainSprite = sprite;
        this.addClickHandler();
    }

    protected addClickHandler(){
        this.mainSprite.interactive = true;
        this.mainSprite.eventMode = "static";
        this.mainSprite.interactiveChildren = true;
        this.mainSprite.on('pointerdown', this.handleClick.bind(this));
    }

    public defaultState(){
        this.mainSprite.texture = this.activeTexture;
        this.mainSprite.tint = 0xffffff;
    }

    public spinningState(){
        this.mainSprite.texture = this.activeTexture;
        this.mainSprite.tint = 0.3 * 0xffffff;
    }

    public disabledState(){
        this.mainSprite.texture = this.disabledTexture;
        this.mainSprite.tint = 0xffffff;
    }

    protected handleClick(): void {
        if(this.mainSprite.texture == this.disabledTexture) return;
        this.clickCallback();
    }
}