import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { DEAL_STAGE_LABELS } from '../../utils/constants';

const PIE_COLORS = ['#4F5AF7', '#E2A33D', '#1F9D6C', '#D64545', '#8A6416', '#3D46D1'];

export default function DashboardCharts({ leadsByStatus, dealsByStage }) {
  const leadData = Object.entries(leadsByStatus || {}).map(([name, value]) => ({
    name,
    value,
  }));

  const dealData = Object.entries(dealsByStage || {}).map(([stage, count]) => ({
    stage: DEAL_STAGE_LABELS[stage] || stage,
    count,
  }));

  return (
    <div className="chart-grid">
      <div className="card card-pad">
        <h3 style={{ fontSize: 15, marginBottom: 16 }}>Deals by stage</h3>
        {dealData.length === 0 ? (
          <p style={{ color: 'var(--ink-soft)', fontSize: 13 }}>No deals yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={dealData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="stage" tick={{ fontSize: 11.5 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11.5 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#4F5AF7" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="card card-pad">
        <h3 style={{ fontSize: 15, marginBottom: 16 }}>Leads by status</h3>
        {leadData.length === 0 ? (
          <p style={{ color: 'var(--ink-soft)', fontSize: 13 }}>No leads yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={leadData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={2}
              >
                {leadData.map((_, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
