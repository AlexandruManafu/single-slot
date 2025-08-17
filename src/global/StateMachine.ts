export class StateMachine {
    protected transitions: { [key: string]: string[] } = {};
    protected stateCallbacks: { [key: string]: () => void } = {};
    protected transitionCallbacks: { [key: string]: () => void } = {};
    protected stateExitCallbacks: { [key: string]: () => void } = {};
    public currentState: string | null = null;
    public debugCallback: ((state: string) => void) | null = null;

    AddTransition(from: string, to: string | string[]): void {
        if (Array.isArray(to)) {
            this.transitions[from] = to;
        } else {
            if (this.transitions[from]) {
                this.transitions[from].push(to);
            } else {
                this.transitions[from] = [to];
            }
        }
    }

    RemoveTransition(from: string): void {
        delete this.transitions[from];
    }

    AddStateCallback(name: string, callback: () => void): void {
        this.stateCallbacks[name] = callback;
    }

    AddStateExitCallback(name: string, callback: () => void): void {
        this.stateExitCallbacks[name] = callback;
    }

    AddTransitionCallback(from: string, to: string, callback: () => void): void {
        this.transitionCallbacks[from + to] = callback;
    }

    ChangeState(nextState: string): void {
        const callback = this.stateCallbacks[nextState];
        let exitCallback: (() => void) | undefined = undefined;

        if (this.currentState === null) {
            this.currentState = nextState;
            callback?.();
            this.debugCallback?.(this.currentState);
            return;
        } else {
            exitCallback = this.stateExitCallbacks[this.currentState];
        }

        const availableStates = this.transitions[this.currentState];

        if (availableStates) {
            for (const state of availableStates) {
                if (state === nextState) {
                    const transitionCallback = this.transitionCallbacks[this.currentState + nextState];

                    this.currentState = nextState;
                    exitCallback?.();
                    if (transitionCallback) {
                        transitionCallback();
                    }
                    this.debugCallback?.(this.currentState);
                    callback?.();
                    return;
                }
            }
        }
    }
}