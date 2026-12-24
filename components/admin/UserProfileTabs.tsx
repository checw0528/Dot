import { clsx } from 'clsx';

const TABS = [
  { id: 'basic', label: '기본 정보' },
  { id: 'decorate', label: '프로필 꾸미기' },
] as const;

export type UserProfileTab = (typeof TABS)[number]['id'];

type UserProfileTabsProps = {
  activeTab: UserProfileTab;
  onChange: (tab: UserProfileTab) => void;
};

export function UserProfileTabs({ activeTab, onChange }: UserProfileTabsProps) {
  return (
    <div className="flex shrink-0 border-b border-(--border-default) px-(--space-sm)">
      {TABS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === activeTab}
          onClick={() => onChange(id)}
          className={clsx(
            'h-12 cursor-pointer border-b-3 px-(--space-sm) font-bold',
            id === activeTab
              ? 'border-(--point-purple-dark) text-(--text-default)'
              : 'border-transparent text-(--text-sub)',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
