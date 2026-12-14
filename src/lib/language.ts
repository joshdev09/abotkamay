"use client";

import { useEffect, useSyncExternalStore } from "react";

export type Language = "en" | "fil";

const STORAGE_KEY = "abotkamay:language";
const LANGUAGE_EVENT = "abotkamay-language-change";
let memoryFallback: Language = "en";

function readLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "fil" ? "fil" : "en";
  } catch {
    return memoryFallback;
  }
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LANGUAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LANGUAGE_EVENT, onStoreChange);
  };
}

export function setLanguage(language: Language): void {
  memoryFallback = language;
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Private mode or full storage: memoryFallback keeps the choice for this visit.
  }
  window.dispatchEvent(new Event(LANGUAGE_EVENT));
}

export function useLanguage(): Language {
  return useSyncExternalStore(subscribe, readLanguage, () => "en");
}

/**
 * For translated pages: also sets <html lang>. Program pages are English only,
 * so the document language goes back to English on leaving.
 */
export function useDocumentLanguage(): Language {
  const language = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [language]);

  return language;
}
