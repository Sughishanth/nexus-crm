import { useEffect, useState } from 'react';
import { dashboardApi } from '../../api/dashboardApi';
import StatsCard from '../../components/dashboard/StatsCard';
import DashboardCharts from '../../components/dashboard/DashboardCharts';
import Loader from '../../components/common/Loader';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount || 0);
}

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    dashboardApi
      .getSummary()
      .then((data) => {
        if (mounted) setSummary(data);
      })
      .catch(() => {
        if (mounted) setError('Could not load dashboard data.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loader />;
  if (error) return <div className="form-error-banner">{error}</div>;
  if (!summary) return null;

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
          <p className="subtitle">A snapshot of your pipeline, right now.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard label="Total leads" value={summary.totalLeads} icon="◎" tone="primary" />
        <StatsCard label="Total customers" value={summary.totalCustomers} icon="◈" tone="accent" />
        <StatsCard label="Open deals" value={summary.openDealsCount} icon="◇" tone="primary" />
        <StatsCard label="Won value" value={formatCurrency(summary.wonDealValue)} icon="✓" tone="success" />
      </div>

      <DashboardCharts leadsByStatus={summary.leadsByStatus} dealsByStage={summary.dealsByStage} />
    </>
  );
}
