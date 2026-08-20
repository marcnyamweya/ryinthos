export type WindowState = {
    id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
};

export type WindowsState = Record<string, WindowState>;

export type WindowsAction =
  | {
      type: "OPEN";
      id: string;
      window: Omit<WindowState, "id" | "zIndex">;
    }
  | { type: "CLOSE"; id: string }
  | { type: "FOCUS"; id: string };
