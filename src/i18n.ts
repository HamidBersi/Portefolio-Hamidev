import React from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

export const resources = {
  fr: {
    translation: {
      header: { 
        title: "Hamid BERSI", 
        subtitle: "Alternance TSSR" 
      },
      nav: { 
        home: "Accueil", 
        about: "À propos", 
        projects: "Projets",
        contact: "Contact"
      },
      buttons: { 
        contact: "Contactez-moi",
        projects: "Mes Projets",
        cv: "Mon CV"
      },
      main: {
        hello: "Bonjour, Je suis",
        description: "Je cherche un contrat d’apprentissage en systèmes et réseaux à Strasbourg. Disponible dès janvier 2027. Des outils que j’ai créés tournent déjà dans deux restaurants."
      },
      about: {
        title: "À Propos de moi",
        description: "Je prépare une alternance de technicien supérieur systèmes et réseaux. J’ai déjà mis en service des outils utilisés chaque jour : menus, suggestions du jour et espace gérant.",
        technicalSkills: "Compétences techniques",
        softSkills: "En pratique",
        systems: "Systèmes",
        data: "Données",
        apps: "Applications",
        skills: {
          production: {
            title: "Mise en service",
            description: "Menus et suggestions déjà utilisés en salle"
          },
          updates: {
            title: "Mises à jour",
            description: "Carte, prix et ruptures depuis le téléphone"
          },
          followup: {
            title: "Suivi",
            description: "Impression, QR code et carte tenus à jour"
          },
          languages: {
            title: "Langues",
            description: "Interfaces en français, anglais, allemand et italien"
          }
        }
      },
      projects: {
        title: "Mes Projets",
        demo: "Demo",
        code: "Code",
        live: "En production",
        items: {
          felicita: {
            title: "Félicità — menu et suggestions",
            description: "Menu en 4 langues par QR code, suggestions du jour sur l’écran en salle, et espace gérant pour la carte et les suggestions."
          },
          grappa: {
            title: "La Grappa — carte digitale",
            description: "Menu en 4 langues par QR code, et espace gérant pour les plats, les prix, l’impression et le QR."
          },
          site: {
            title: "Félicità — site vitrine",
            description: "Site du restaurant : carte, suggestions, réservation et horaires, branché sur le menu en salle."
          },
          restogest: {
            title: "RestoGest",
            description: "Fournisseurs, catalogue, panier et commandes. API Express, interface React, Postgres dans Docker."
          },
          supply: {
            title: "SupplyTable",
            description: "Catalogue de fournisseurs et de produits, avec connexion et historique."
          },
          alentours: {
            title: "Entreprises autour",
            description: "Carte des entreprises autour d’un lieu, avec Google Maps."
          }
        }
      },
      contact: {
        title: "Une alternance TSSR ?",
        description: "Je cherche une entreprise pour un contrat d’apprentissage TSSR, dès janvier 2027.",
        form: {
          title: "Envoyez-moi un message",
          name: "Nom complet",
          namePlaceholder: "Votre nom complet",
          email: "Email",
          emailPlaceholder: "votre@email.com",
          message: "Message",
          messagePlaceholder: "Un poste en alternance, une question...",
          send: "Envoyer le message",
          sending: "Envoi en cours...",
          success: "Message envoyé avec succès !",
          error: "Une erreur est survenue. Réessayez."
        }
      },
      footer: {
        rights: "Tous droits réservés."
      }
    }
  },
  en: {
    translation: {
      header: { 
        title: "Hamid BERSI", 
        subtitle: "TSSR apprenticeship" 
      },
      nav: { 
        home: "Home", 
        about: "About", 
        projects: "Projects",
        contact: "Contact"
      },
      buttons: { 
        contact: "Contact me",
        projects: "My Projects",
        cv: "My CV"
      },
      main: {
        hello: "Hello, I am",
        description: "I am looking for a systems and networks apprenticeship in Strasbourg. Available from January 2027. Tools I built are already running in two restaurants."
      },
      about: {
        title: "About me",
        description: "I am preparing a systems and networks apprenticeship. I have already put tools into daily use: menus, daily suggestions, and a manager area.",
        technicalSkills: "Technical Skills",
        softSkills: "In practice",
        systems: "Systems",
        data: "Data",
        apps: "Applications",
        skills: {
          production: {
            title: "In service",
            description: "Menus and suggestions already used in the dining room"
          },
          updates: {
            title: "Updates",
            description: "Menu, prices and sold-out items from the phone"
          },
          followup: {
            title: "Follow-up",
            description: "Printing, QR code and menu kept up to date"
          },
          languages: {
            title: "Languages",
            description: "Interfaces in French, English, German and Italian"
          }
        }
      },
      projects: {
        title: "My Projects",
        demo: "Demo",
        code: "Code",
        live: "In production",
        items: {
          felicita: {
            title: "Félicità — menu and suggestions",
            description: "Menu in 4 languages via QR code, daily suggestions on the dining-room screen, and a manager area for the menu and the suggestions."
          },
          grappa: {
            title: "La Grappa — digital menu",
            description: "Menu in 4 languages via QR code, and a manager area for dishes, prices, printing and the QR code."
          },
          site: {
            title: "Félicità — website",
            description: "Restaurant website: menu, suggestions, booking and hours, fed by the dining-room menu."
          },
          restogest: {
            title: "RestoGest",
            description: "Suppliers, catalog, cart and orders. Express API, React interface, Postgres in Docker."
          },
          supply: {
            title: "SupplyTable",
            description: "Supplier and product catalog, with sign-in and a history."
          },
          alentours: {
            title: "Businesses nearby",
            description: "Map of businesses around a place, with Google Maps."
          }
        }
      },
      contact: {
        title: "A TSSR apprenticeship?",
        description: "I am looking for a company for a TSSR apprenticeship contract, from January 2027.",
        form: {
          title: "Send me a message",
          name: "Full name",
          namePlaceholder: "Your full name",
          email: "Email",
          emailPlaceholder: "your@email.com",
          message: "Message",
          messagePlaceholder: "An apprenticeship role, a question...",
          send: "Send message",
          sending: "Sending...",
          success: "Message sent successfully!",
          error: "An error occurred. Please try again."
        }
      },
      footer: {
        rights: "All rights reserved."
      }
    }
  },
  de: {
    translation: {
      header: { 
        title: "Hamid BERSI", 
        subtitle: "TSSR-Ausbildung" 
      },
      nav: { 
        home: "Startseite", 
        about: "Über mich", 
        projects: "Projekte",
        contact: "Kontakt"
      },
      buttons: { 
        contact: "Kontaktieren Sie mich",
        projects: "Meine Projekte",
        cv: "Lebenslauf"
      },
      main: {
        hello: "Hallo, ich bin",
        description: "Ich suche einen Ausbildungsvertrag in Systemen und Netzwerken in Straßburg. Verfügbar ab Januar 2027. Von mir entwickelte Werkzeuge laufen bereits in zwei Restaurants."
      },
      about: {
        title: "Über mich",
        description: "Ich bereite eine Ausbildung als Techniker für Systeme und Netzwerke vor. Einige Werkzeuge sind bereits täglich im Einsatz: Speisekarten, Tagesempfehlungen und ein Bereich für die Leitung.",
        technicalSkills: "Technische Fähigkeiten",
        softSkills: "In der Praxis",
        systems: "Systeme",
        data: "Daten",
        apps: "Anwendungen",
        skills: {
          production: {
            title: "Im Einsatz",
            description: "Speisekarten und Empfehlungen bereits im Saal genutzt"
          },
          updates: {
            title: "Aktualisierungen",
            description: "Karte, Preise und Ausverkauftes vom Telefon aus"
          },
          followup: {
            title: "Nachverfolgung",
            description: "Druck, QR-Code und Karte auf dem neuesten Stand"
          },
          languages: {
            title: "Sprachen",
            description: "Oberflächen auf Französisch, Englisch, Deutsch und Italienisch"
          }
        }
      },
      projects: {
        title: "Meine Projekte",
        demo: "Demo",
        code: "Code",
        live: "Im Einsatz",
        items: {
          felicita: {
            title: "Félicità — Karte und Empfehlungen",
            description: "Speisekarte in 4 Sprachen per QR-Code, Tagesempfehlungen auf dem Bildschirm im Saal, und ein Bereich für die Leitung."
          },
          grappa: {
            title: "La Grappa — digitale Karte",
            description: "Speisekarte in 4 Sprachen per QR-Code, und ein Bereich für Gerichte, Preise, Druck und den QR-Code."
          },
          site: {
            title: "Félicità — Website",
            description: "Website des Restaurants: Karte, Empfehlungen, Reservierung und Öffnungszeiten, an die Karte im Saal angebunden."
          },
          restogest: {
            title: "RestoGest",
            description: "Lieferanten, Katalog, Warenkorb und Bestellungen. Express-API, React, Postgres in Docker."
          },
          supply: {
            title: "SupplyTable",
            description: "Katalog von Lieferanten und Produkten, mit Anmeldung und Verlauf."
          },
          alentours: {
            title: "Unternehmen in der Nähe",
            description: "Karte der Unternehmen um einen Ort, mit Google Maps."
          }
        }
      },
      contact: {
        title: "Eine TSSR-Ausbildung?",
        description: "Ich suche ein Unternehmen für einen Ausbildungsvertrag als TSSR, ab Januar 2027.",
        form: {
          title: "Senden Sie mir eine Nachricht",
          name: "Vollständiger Name",
          namePlaceholder: "Ihr vollständiger Name",
          email: "E-Mail",
          emailPlaceholder: "ihre@email.com",
          message: "Nachricht",
          messagePlaceholder: "Eine Ausbildungsstelle, eine Frage...",
          send: "Nachricht senden",
          sending: "Senden...",
          success: "Nachricht erfolgreich gesendet!",
          error: "Ein Fehler ist aufgetreten. Versuchen Sie es erneut."
        }
      },
      footer: {
        rights: "Alle Rechte vorbehalten."
      }
    }
  }
} as const;

/* ---------- Types utiles (clés typées) ---------- */
type Lang = keyof typeof resources;
type Dict = (typeof resources)[Lang];

// Construit "a", "a.b", "a.b.c"… pour typer t("…")
type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;
type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends Record<string, any>
    ? K | Join<K, NestedKeyOf<T[K]>>
    : K;
}[keyof T & string];

type TKey = NestedKeyOf<Dict>;
type TParams = Record<string, string | number>;

type I18nContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <K extends TKey>(key: K, params?: TParams) => string;
  LANGS: Lang[];
};

/* ---------- Contexte ---------- */
const I18nContext = createContext<I18nContextValue | null>(null);
const LANGS: Lang[] = ["fr", "en", "de"];

const detectInitialLang = (): Lang => {
  const saved = localStorage.getItem("lang") as Lang | null;
  if (saved && LANGS.includes(saved)) return saved;
  const n = (navigator.language || "fr").toLowerCase();
  if (n.startsWith("de")) return "de";
  if (n.startsWith("en")) return "en";
  return "fr";
};

const getByPath = <T extends object>(obj: T, path: string) =>
  path
    .split(".")
    .reduce<any>(
      (acc, k) => (acc?.[k] !== undefined ? acc[k] : undefined),
      obj
    );

const interpolate = (str: string, params: TParams = {}) =>
  str.replace(/{{\s*([\w.]+)\s*}}/g, (_, k) => String(params[k] ?? `{{${k}}}`));

/* ---------- Provider ---------- */
export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang; // accessibilité/SEO
  }, [lang]);

  const dict = resources[lang].translation;

  const t = useMemo(() => {
    return <K extends TKey>(key: K, params?: TParams) => {
      const value = getByPath(dict, key as string);
      if (value === undefined) return key as string;
      return typeof value === "string"
        ? interpolate(value, params)
        : String(value);
    };
  }, [dict]);

  const value: I18nContextValue = useMemo(
    () => ({ lang, setLang, t, LANGS }),
    [lang, t]
  );

  return React.createElement(I18nContext.Provider, { value }, children);
}

/* ---------- Hook ---------- */
export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("Wrap your app with <I18nProvider>.");
  return ctx;
}

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: "fr",
    lng: "fr", // Langue par défaut explicite
    debug: true, // Pour voir les erreurs en console
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
