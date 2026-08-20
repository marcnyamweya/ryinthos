import Desktop from "@/components/Desktop/Desktop";
import { WindowsProvider } from "@/lib/windows/WindowsContext";

export default function Home() {
    return (
        <WindowsProvider>
            <Desktop />
        </WindowsProvider>
    );
}