import { useNavigate } from 'react-router-dom';
import { DEAL_STAGE_LABELS } from '../../utils/constants';

const stageTone = {
  Prospecting: 'badge-primary',
  Negotiation: 'badge-accent',
  ProposalSent: 'badge-accent',
  Won: 'badge-success',
  Lost: 'badge-danger',
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount || 0);
}

export default function DealTable({ deals, onDelete }) {
  const navigate = useNavigate();

  if (!deals.length) {
    return (
      <div className="empty-state">
        <h3>No deals yet</h3>
        <p>Create a deal against a customer to start tracking revenue.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Stage</th>
            <th>Probability</th>
            <th>Expected close</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {deals.map((d) => (
            <tr key={d.id}>
              <td style={{ fontWeight: 600 }}>{d.title}</td>
              <td>{d.customerName || '—'}</td>
              <td>{formatCurrency(d.amount)}</td>
              <td>
                <span className={`badge ${stageTone[d.stage] || 'badge-neutral'}`}>
                  {DEAL_STAGE_LABELS[d.stage] || d.stage}
                </span>
              </td>
              <td>{d.probability}%</td>
              <td>{d.expectedCloseDate ? new Date(d.expectedCloseDate).toLocaleDateString() : '—'}</td>
              <td>
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/deals/edit/${d.id}`)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDelete(d.id)}>
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
