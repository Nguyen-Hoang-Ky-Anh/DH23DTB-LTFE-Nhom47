import { Outlet } from "react-router-dom";
import FloatingPageButtons from "./components/ui/floating-page-btns/FloatingPageButtons.tsx";

export default function RootLayout() {
    return (
        <>
            <Outlet />
            <FloatingPageButtons />
        </>
    );
}