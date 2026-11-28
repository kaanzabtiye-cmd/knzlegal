import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import App from "./App.jsx";
import { LANGS } from "./seo.js";
import "./styles.css";

/**
 * Vercel Web Analytics: çerez kullanmayan ziyaret istatistiği (Vercel panelinde Analytics açık olmalıdır).
 * Sayfa içi gezinmede her adres ayrı sayılır; "route" aynı türdeki sayfaları (ör. bütün blog yazıları) panelde gruplar.
 * Yalnızca tarayıcıda çalışır; build sırasındaki hazır HTML'e (entry-server.jsx) girmez.
 */
function SiteAnalytics() {
  const { pathname } = useLocation();
  const [lang, section, param] = pathname.split("/").filter(Boolean);
  const mode = import.meta.env.DEV ? "development" : "production";
  // "/" yalnızca dil adresine yönlendirir: sayılmaz (path boş bırakılır).
  if (!lang) return <Analytics mode={mode} route="/" path={null} />;
  const detail = { blog: "/[slug]", practice: "/[id]" }[section] || "/[...]";
  const route = LANGS.includes(lang) ? "/[lang]" + (section ? `/${section}` : "") + (param ? detail : "") : "/404";
  return <Analytics mode={mode} route={route} path={pathname} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <SiteAnalytics />
    </BrowserRouter>
  </React.StrictMode>
);
