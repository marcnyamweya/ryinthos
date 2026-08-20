'use client';

import { useWindows } from "@/lib/windows/WindowsContext";
// import { Taskbar } from "./Taskbar";
import Window from "../Windows/Window";
import styles from "./Desktop.module.css";

let demoWindowCount = 0;

export default function Desktop() {
    const { windows, dispatch } = useWindows();
    const windowList = Object.values(windows).sort((a, b) => a.zIndex - b.zIndex);

    const openDemoWindow = () => {
        demoWindowCount++;

        dispatch({
            type: "OPEN",
            id: crypto.randomUUID(),
            window:{
                        title: `Notepad ${demoWindowCount}`,
        x: 120 + demoWindowCount * 24,
        y: 80 + demoWindowCount * 24,
        width: 420,
        height: 280,
        },
        });
    };

    return (
        <div className={styles.desktop}>
            {windowList.map((window) => (
                <Window
                    key={window.id}
                    title={window.title}
                    x={window.x}
                    y={window.y}
                    width={window.width}
                    height={window.height}
                    zIndex={window.zIndex}
                    onClose={() => dispatch({ type: "CLOSE", id: window.id })}
                    onFocus={() => dispatch({ type: "FOCUS", id: window.id })}
                >
                    <p style={{ padding: 16 }}>Hello from {window.title}.</p>
                </Window>
            ))}
            <button onClick={openDemoWindow} className={styles.openButton}>
                Open Demo Window
            </button>
        </div>
    );
}