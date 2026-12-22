import { Bell, SquarePen } from 'lucide-react';

const MENU_LABELS = ['Main', 'Portfolio', 'My Page', 'Growth'];

export function Header() {
  return (
    <header className="header border-b border-(--border-default)">
      <span className="header__logo">DOT</span>
      <nav className="header__nav">
        {MENU_LABELS.map((label) => (
          <span key={label} className="header__link">
            {label}
          </span>
        ))}
      </nav>
      <div className="header__actions">
        <button type="button" className="header__button">
          <SquarePen className="size-4" />
          Create a Portfolio
        </button>
        <button type="button" aria-label="알림" className="header__noti header__noti--new">
          <Bell className="size-5.5" />
        </button>
        <span className="header__avatar">이</span>
      </div>
    </header>
  );
}
