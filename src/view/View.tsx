import { useEffect, useState } from 'react'
import { PRELOADER_HTML, preloaderErrorHtml, TakeSix, type Theme } from '@takesix/react'
import { loadFromLocation, type Loaded } from './source'

// A read-only diagram that fills the window, for links and embeds (Notion,
// wikis, a README). ?theme=light|dark forces a theme, otherwise the system
// setting wins.

function themeFromUrl(): Theme {
  const theme = new URLSearchParams(window.location.search).get('theme')
  return theme === 'light' || theme === 'dark' ? theme : 'auto'
}

export function View() {
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [theme] = useState(themeFromUrl)

  useEffect(() => {
    let current = true
    void loadFromLocation(window.location).then(result => { if (current) setLoaded(result) })
    return () => { current = false }
  }, [])

  useEffect(() => {
    if (theme === 'auto') delete document.documentElement.dataset.theme
    else document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (loaded?.ok) document.title = `${loaded.document.title} · TakeSix`
  }, [loaded])

  // The same loading screen as in the page's HTML, so nothing flickers
  if (!loaded) return <div className="view-message" dangerouslySetInnerHTML={{ __html: PRELOADER_HTML }} />
  if (!loaded.ok) return <div className="view-message" dangerouslySetInnerHTML={{ __html: preloaderErrorHtml(loaded.message) }} />
  return <TakeSix className="view" document={loaded.document} baseUrl={loaded.baseUrl} theme={theme} menu syncUrl />
}
