import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "../locales/en.json";
import es from "../locales/es.json";
import pr from "../locales/pr.json";
import { modoraTranslations } from "../demos/modora/locales/modoraTranslations";
import { nexoraTranslations } from "../demos/nexora/locales/nexoraTranslations";
import { cafeTranslations } from "../demos/cafe/locales/cafeTranslations";
import { agencyTranslations } from "../demos/agency/locales/agencyTranslations";
import { coachTranslations } from "../demos/coach/locales/coachTranslations";

const savedLang = typeof window !== "undefined" ? localStorage.getItem("legacy_it_lang") : null;

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          ...en,
          modoraDemo: modoraTranslations.en,
          nexoraDemo: nexoraTranslations.en,
          cafeDemo: cafeTranslations.en,
          agencyDemo: agencyTranslations.en,
          coachDemo: coachTranslations.en,
        },
      },
      es: {
        translation: {
          ...es,
          modoraDemo: modoraTranslations.es,
          nexoraDemo: nexoraTranslations.es,
          cafeDemo: cafeTranslations.es,
          agencyDemo: agencyTranslations.es,
          coachDemo: coachTranslations.es,
        },
      },
      pr: {
        translation: {
          ...pr,
          modoraDemo: modoraTranslations.pr,
          nexoraDemo: nexoraTranslations.pr,
          cafeDemo: cafeTranslations.pr,
          agencyDemo: agencyTranslations.pr,
          coachDemo: coachTranslations.pr,
        },
      },
    },
    lng: savedLang || "en",
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
