import { Container, Sprite } from "pixi.js";
import { Names } from "../global/Utils";
import { SimplePoint } from "../global/Utils";
import { forEach } from "lodash";

export class Background {

    protected reelPositions: SimplePoint[]= [
        {x: 550, y: 400}
    ]

    constructor(assets: Map<string,any>, container: Container){
        const reel = assets.get(Names.REEL);

        forEach(this.reelPositions, (pos)=>{
            const sprite = new Sprite(reel);
            sprite.x = pos.x; 
            sprite.y = pos.y;
            sprite.anchor.set(0.5);
            container.addChild(sprite);
        });
    }
}