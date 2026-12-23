type PanelHeaderProps = {
  title: string;
  description: string;
};

export function PanelHeader({ title, description }: PanelHeaderProps) {
  return (
    <header className="flex flex-col gap-1 border-b border-(--border-default) pb-(--space-xs)">
      <h3 className="text-(length:--fs-h3) leading-7 font-medium">{title}</h3>
      <p className="text-(length:--fs-body-sub) leading-5.5 text-(--text-sub)">{description}</p>
    </header>
  );
}
