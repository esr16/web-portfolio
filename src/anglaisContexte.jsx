import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "./anglais.js";

const LangContext = createContext();

export function LangProvider({ children }) {
    const [lang, setLang] = useState(() => {
        try { return localStorage.getItem("lang") || "fr"; } catch { return "fr"; }
    });

    useEffect(() => {
        try { localStorage.setItem("lang", lang); } catch { /* ignore */ }
        document.documentElement.lang = lang;
    }, [lang]);

    const t = (key) => translations[lang][key] ?? translations.fr[key] ?? key;

    return (
        <LangContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LangContext.Provider>
    );
}

export const useLang = () => useContext(LangContext);