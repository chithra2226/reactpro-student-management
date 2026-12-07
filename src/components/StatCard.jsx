/**
 * StatCard component
 * Reusable dashboard metric card demonstrating props and clean visual hierarchy.
 */
export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = 'indigo',
  trend,
}) {
  return (
    <div className={`stat-card stat-card--${variant}`}>
      <div className="stat-card-top">
        <div>
          <p className="stat-card-label">{title}</p>
          <h3 className="stat-card-value">{value}</h3>
        </div>
        {Icon && (
          <div className={`stat-card-icon stat-icon--${variant}`}>
            <Icon size={22} />
          </div>
        )}
      </div>
      {(subtitle || trend) && (
        <div className="stat-card-footer">
          {trend && <span className={`stat-trend stat-trend--${variant}`}>{trend}</span>}
          {subtitle && <span className="stat-subtitle">{subtitle}</span>}
        </div>
      )}
    </div>
  );
}

export default StatCard;
