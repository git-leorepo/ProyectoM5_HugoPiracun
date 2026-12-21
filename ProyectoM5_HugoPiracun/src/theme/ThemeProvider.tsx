import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { ThemeContext } from "./ThemeContext";
import type { Theme } from "./ThemeContext.types";


function getInitialTheme(): Theme {
    //1. Comprobamos si existe estado en localStorage
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        return savedTheme;
    }

    //2. si no hay tema en localstorage, lo tomamos del sistema
    const systemTheme: Theme =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";

    //3. lo actualizamos en el localstorage
    localStorage.setItem("theme", systemTheme);

    return systemTheme;
}

export function ThemeProvider({ children }: PropsWithChildren) {
    //react ejecutara esa funcion solo una vez:
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    //Actualiza tema al cargar aplicacion o modificar tema
    useEffect(() => {
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    //Cambia el tema y actualizar en localStorage:
    const toggleTheme = useCallback(() => {
        setTheme((prev) => {
            const newTheme: Theme = prev === "dark" ? "light" : "dark";
            localStorage.setItem("theme", newTheme);
            return newTheme;
        });
    }, []);

    //Memoriza el valor que recibe el context
    const value = useMemo(
        () => ({
            
            theme,
            toggleTheme,
        }),
        [theme, toggleTheme],
    );

    return (<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>);
}