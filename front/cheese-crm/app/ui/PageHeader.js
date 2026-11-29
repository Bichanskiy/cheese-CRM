export function PageHeader({
  eyebrow,
  title,
  actions,
  className = "",
  eyebrowClassName = "",
  titleClassName = "",
  actionsClassName = "",
}) {
  const headerClass = ["dashboard-page__header", className].filter(Boolean).join(" ");
  const eyebrowClass = ["dashboard-page__eyebrow", eyebrowClassName].filter(Boolean).join(" ");
  const titleClass = ["dashboard-page__title", titleClassName].filter(Boolean).join(" ");
  const actionsClass = ["dashboard-page__actions", actionsClassName].filter(Boolean).join(" ");

  return (
    <header className={headerClass}>
      <div>
        {eyebrow && <p className={eyebrowClass}>{eyebrow}</p>}
        <h1 className={titleClass}>{title}</h1>
      </div>
      {actions && <div className={actionsClass}>{actions}</div>}
    </header>
  );
}
