import React from 'react';
import { PORTFOLIO } from '../data/portfolioData';

export type RouteKey = 'home' | 'about' | 'archive' | 'skills' | 'project';

interface HeaderProps {
  currentRoute: RouteKey;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (path: string) => void;
}

const MENU_ITEMS: {
  key: 'home' | 'about' | 'archive' | 'skills';
  label: string;
  path: string;
}[] = [
  { key: 'home', label: 'HOME', path: '/' },
  { key: 'about', label: 'ABOUT', path: '/about' },
  { key: 'archive', label: 'ARCHIVE', path: '/archive' },
  { key: 'skills', label: 'SKILLS', path: '/skills' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  menuOpen,
  onToggleMenu,
  onNavigate,
}) => {
  const activeKey: 'home' | 'about' | 'archive' | 'skills' =
    currentRoute === 'about'
      ? 'about'
      : currentRoute === 'archive'
        ? 'archive'
        : currentRoute === 'skills'
          ? 'skills'
          : 'home';

  const inactiveItems = MENU_ITEMS.filter((item) => item.key !== activeKey);
  const activeItem =
    MENU_ITEMS.find((item) => item.key === activeKey) ?? MENU_ITEMS[0];

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (menuOpen) onToggleMenu();
    onNavigate(path);
  };

  return (
    <header className={`header${menuOpen ? ' opened' : ''}`}>
      {currentRoute !== 'project' || menuOpen ? (
        <div className="header__nav-bar">
          <a
            href="/"
            className="header__brand"
            onClick={(e) => handleLinkClick(e, '/')}
          >
            <span>{PORTFOLIO.brandShort}</span>
            <span className="header__brand-date">{PORTFOLIO.statusLine}</span>
          </a>

          <div className="header__toggle-wrap">
            <button
              id="nb-opener"
              type="button"
              className="header__nav-bar-link header__nav-bar-link--open"
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              aria-controls="nav-menu-overlay"
            >
              Menu
            </button>
            <button
              id="nb-close"
              type="button"
              className="header__nav-bar-link header__nav-bar-link--close"
              onClick={onToggleMenu}
              aria-label="Close navigation menu"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}

      {/* Full-Screen Asymmetric Menu Overlay: HOME | ABOUT | ARCHIVE | SKILLS */}
      <nav
        id="nav-menu-overlay"
        className="header__nav-menu"
        aria-label="Main Navigation"
        aria-hidden={!menuOpen}
      >
        <div className="header__nav-menu-inner">
          <div className="header__nav-menu-inactive">
            {inactiveItems.map((item) => (
              <a
                key={item.key}
                href={item.path}
                className="header__nav-menu-link"
                onClick={(e) => handleLinkClick(e, item.path)}
              >
                <span className="b-line">
                  <span className="b-line-item">{item.label}</span>
                </span>
              </a>
            ))}
          </div>

          <div
            className={`header__nav-menu-active${
              activeItem.key === 'archive' ? ' header__nav-menu-active--long' : ''
            }`}
          >
            <span className="b-line">
              <span className="b-line-item">{activeItem.label}</span>
            </span>
          </div>

          <div className="header__nav-menu-socials">
            {PORTFOLIO.socials.map((social) => {
              const isExternal = social.url.startsWith('http');
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="header__social-link"
                >
                  <span className="b-line">
                    <span className="b-line-item">{social.label}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
};
