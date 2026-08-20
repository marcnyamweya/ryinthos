import {WindowsAction,WindowsState} from './types';

export function windowsReducer(
    state: WindowsState,
     action: WindowsAction
    ): WindowsState {
        switch (action.type) {
            case "OPEN": {
                const highestZIndex = Math.max(
                    0,
                    ...Object.values(state).map((window) => window.zIndex)
                );
            return {
                ...state,
                [action.id]: {
                    id: action.id,
                    zIndex: highestZIndex + 1,
                    ...action.window,
                },
            };

        }
        case "CLOSE": {

        }

        case "FOCUS": {

        }
        default:
            return state;

    }
}