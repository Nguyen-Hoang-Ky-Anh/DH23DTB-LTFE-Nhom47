import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../../store/store.ts";
import {toggleTheme} from "../../../store/slice/themeSlice.ts";

export default function ThemeToggleButton() {
    const dispatch = useDispatch<AppDispatch>();
    const isDark = useSelector((state: RootState) => state.theme.isDark);

    return (
        <button
            type="button"
            className="btn btn-outline-secondary floating-page-button theme-toggle-btn"
            title={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            onClick={() => dispatch(toggleTheme())}
        >
            <i className={isDark ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
        </button>
    );
}