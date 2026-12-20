const THEME_KEY = 'focus-color-theme';
const BUTTON_SELECTOR = '.switcher__button';
const ACTIVE_CLASS = 'switcher__button--current';
const THEMES = ['light', 'dark', 'auto'];

function getButtons() {
  return Array.from(document.querySelectorAll(BUTTON_SELECTOR));
}

function getButtonTheme(button) {
  return THEMES.find((theme) => button.classList.contains(`switcher__button--${theme}`));
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.remove('theme-light', 'theme-dark');

  if (theme === 'light' || theme === 'dark') {
    root.classList.add(`theme-${theme}`);
  }

  getButtons().forEach((button) => {
    const isCurrent = getButtonTheme(button) === theme;
    button.classList.toggle(ACTIVE_CLASS, isCurrent);
    button.disabled = isCurrent;
  });

  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    // Доступ к хранилищу может быть запрещён настройками браузера.
  }
}

function getStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return THEMES.includes(value) ? value : 'auto';
  } catch (error) {
    return 'auto';
  }
}

function startThemeSwitcher() {
  applyTheme(getStoredTheme());

  getButtons().forEach((button) => {
    button.addEventListener('click', () => {
      const theme = getButtonTheme(button);
      if (theme) {
        applyTheme(theme);
      }
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startThemeSwitcher);
} else {
  startThemeSwitcher();
}
