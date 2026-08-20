"use client";

import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import { windowsReducer } from "./reducer";
import { WindowsAction, WindowsState } from "./types";

type WindowsContextValue = {
  windows: WindowsState;
  dispatch: Dispatch<WindowsAction>;
};

const WindowsContext = createContext<WindowsContextValue | null>(null);

export function WindowsProvider({ children }: { children: ReactNode }) {
    const [windows, dispatch] = useReducer(windowsReducer, {});

    return (
        <WindowsContext.Provider value={{  windows, dispatch }}>
            {children}
        </WindowsContext.Provider>
    );
}

export function useWindows(){
    const context = useContext(WindowsContext);

    if (!context) {
            throw new Error("useWindows must be used within a WindowsProvider");
    }

    return context;
}