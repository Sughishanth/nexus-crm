export default function StatsCard({ label, value, icon, tone = 'primary' }) {
  const toneColors = {
    primary: { bg: 'var(--primary-tint)', color: 'var(--primary-dark)' },
    success: { bg: 'var(--success-tint)', color: 'var(--success)' },
    accent: { bg: 'var(--accent-tint)', color: '#8A6416' },
    danger: { bg: 'var(--danger-tint)', color: 'var(--danger)' },
  };
  const colors = toneColors[tone] || toneColors.primary;

  return (
    <div className="card stat-card">
      <div className="stat-icon" style={{ background: colors.bg, color: colors.color }}>
        <span aria-hidden="true">{icon}</span>
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}
