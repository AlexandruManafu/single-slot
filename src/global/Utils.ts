export class Names{
    public static REEL = "REEL.png"
    public static PLAY = "PLAY.png"
    public static PLAY_DISABLED = "PLAY_DISABLED.png"
    public static SYMBOL = "SYM0{1}.png"
    public static WIN_BG = "WIN_BG.png"
}

export class State {
    public static DEFAULT = "DEFAULT";
    public static SPIN = "SPIN";
    public static SLAM_STOP = "SLAM_STOP";
    public static WIN_ANIMATIONS = "WIN_ANIMATIONS";
}

export class Constants {
    public static MIN_WIN = 2;
    public static MIN_WIN_MULTIPLIER = 2;
    public static MAX_WIN_MULTIPLIER = 3;
}

export class SimplePoint {
    public x: number;
    public y: number;
}