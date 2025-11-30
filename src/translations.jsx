import React, { createContext, useContext } from "react";

const strings = {
  en: {
    "Dashboard": "Dashboard",
    "Crop Advisory": "Crop Advisory",
    "Weather": "Weather",
    "Market Prices": "Market Prices",
    "Resources": "Resources",
    "Forum": "Forum",
    "Profile": "Profile",
    "Sign Out": "Sign Out",
    "Login / Signup": "Login / Signup",
    "Donate": "Donate",
    "Marketplace": "Marketplace",
    "Stories": "Stories",
    "Collaborate": "Collaborate"
  },
  hi: {
    "Dashboard": "डैशबोर्ड",
    "Crop Advisory": "फसल सलाह",
    "Weather": "मौसम",
    "Market Prices": "बाजार भाव",
    "Resources": "संसाधन",
    "Forum": "फोरम",
    "Profile": "प्रोफ़ाइल",
    "Sign Out": "लॉग आउट",
    "Login / Signup": "लॉगिन / साइनअप",
    "Donate": "दान",
    "Marketplace": "मार्केटप्लेस",
    "Stories": "कहानियाँ",
    "Collaborate": "सहयोग"
  }
};

const TContext = createContext({ lang: "en" });

export function TProvider({ children, value }) {
  return <TContext.Provider value={value}>{children}</TContext.Provider>;
}

export function useT() {
  const ctx = useContext(TContext);
  return function t(key) {
    const l = ctx.lang || "en";
    return (strings[l] && strings[l][key]) || strings["en"][key] || key;
  };
}

// convenience hook for components that import default
export function useTranslate() {
  const ctx = useContext(TContext);
  const t = (k) => (strings[ctx.lang || "en"] || strings.en)[k] || k;
  return t;
}

// older name used in components above
export function useTLegacy() {
  return useTranslate();
}

// export default small helper
export const useTExport = useTranslate;
export function useTProvider() { return useContext(TContext); }
export default TContext;
