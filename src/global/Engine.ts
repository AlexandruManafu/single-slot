import * as PIXI from 'pixi.js'
import * as _ from 'lodash';
import { gsap } from 'gsap';
import { PixiPlugin } from 'gsap/PixiPlugin';

export interface EngineParams{
    containerId: string,
    width?: number,
    height?: number, 
    antialias: boolean
    name: string
}

export class Engine{
    public static instance: Engine;
    public app : PIXI.Application
    public ticker! : PIXI.Ticker
    public stage: PIXI.Container;
    public assets: Map<string, any> = new Map<string,any>()

    private constructor(protected params: EngineParams) {
        gsap.registerPlugin(PixiPlugin);
        PixiPlugin.registerPIXI(PIXI);
        this.app = new PIXI.Application();
        //Expose Pixi App to Pixi Inspector
        (globalThis as any).__PIXI_APP__ = this.app;
        (globalThis as any).__PIXI_STAGE__ = this.app.stage;
        (globalThis as any).__PIXI_RENDERER__ = this.app.renderer;
    }

    public static getInstance(params?: EngineParams): Engine {
        if (_.isNil(Engine.instance) && !_.isNil(params)) {
            Engine.instance = new Engine(params);
        }
        return Engine.instance;
    }

    async loadAssets(assetPaths: string[]) {
        const assetPromises = [];
        _.forEach(assetPaths, (path)=>{
            const name = path.split('/').pop();
            assetPromises.push(
                PIXI.Assets.load(path).then((asset)=>{
                    this.assets.set(name, asset);
                })
            );
        })
        await Promise.all(assetPromises);
    }

    public init(assetPaths: string[]): Promise<any>{
        const initPromise =  new Promise(resolve => {
            this.app.init().then(()=>{
                document.body.append(this.app.canvas)
                this.app.resizeTo = window;
                this.ticker = this.app.ticker
                this.stage = this.app.stage;
                this.app.stage.label = this.params.name;
                resolve(true)
            })
        });

        const loadAssetsPromise = this.loadAssets(assetPaths)

        return Promise.all([initPromise, loadAssetsPromise]);
    }

    public setCanvasSize(width : number, height:number)
    {
        this.app.renderer.resize(width,height)
    }
}