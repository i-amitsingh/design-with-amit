import { useLayoutEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const themeKey = 'portfolio-theme';

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(themeKey);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // The system preference still works when storage is disabled.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function Navbar() {
  const [theme, setTheme] = useState(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);
    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The selection still applies to the current page.
    }
  }

  const nextTheme = theme === 'light' ? 'dark' : 'light';
  const toggleLabel = `Switch to ${nextTheme} mode`;

  return (
    <header className="container site-header">
      <a className="wordmark" href="/#home">
        Amit Singh
      </a>
      <div className="header-controls">
        <nav aria-label="Main navigation">
          <a href="/#about">About</a>
          <a href="/#projects">Works</a>
          <a href="/#experience">Experience</a>
        </nav>
        <button
          className="theme-switch"
          type="button"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => selectTheme(nextTheme)}
        >
          <svg
            aria-hidden="true"
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {nextTheme === 'light' ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
              </>
            ) : (
              <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}
