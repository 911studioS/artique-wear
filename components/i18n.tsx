'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_LANG, LANGS, LANG_STORAGE_KEY, isLang, translate, type Key, type Lang } from '../lib/i18n/dictionaries'

type Ctx = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (lang: Lang) => void
  t: (key: Key, vars?: Record<string, string | number>) => string
}

const LangContext = createContext<Ctx>({
  lang: DEFAULT_LANG,
  dir: 'ltr',
  setLang: () => {},
  t: (key, vars) => translate(DEFAULT_LANG, key, vars),
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG)

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    } catch {
      saved = null
    }
    if (isLang(saved)) setLangState(saved)
  }, [])

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang) ?? LANGS[0]
    document.documentElement.lang = lang
    document.documentElement.dir = meta.dir
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // storage unavailable: keep the choice for this page only
    }
  }, [])

  const value = useMemo<Ctx>(() => {
    const meta = LANGS.find((l) => l.code === lang) ?? LANGS[0]
    return {
      lang,
      dir: meta.dir,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
    }
  }, [lang, setLang])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useI18n() {
  return useContext(LangContext)
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="lang-switch" role="group" aria-label={t('lang.label')}>
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          className={lang === l.code ? 'lang-btn active' : 'lang-btn'}
          aria-pressed={lang === l.code}
          aria-label={l.name}
          lang={l.code}
          onClick={() => setLang(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
