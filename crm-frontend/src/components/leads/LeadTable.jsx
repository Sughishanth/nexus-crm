import { useNavigate } from 'react-router-dom';

const statusTone = {
  New: 'badge-primary',
  Contacted: 'badge-accent',
  Qualified: 'badge-success',
  Lost: 'badge-danger',
  Converted: 'badge-neutral',
};

export default function LeadTable({ leads, onDelete, onConvert }) {
  const navigate = useNavigate();

  if (!leads.length) {
    return (
      <div className="empty-state">
        <h3>No leads found</h3>
        <p>Create your first lead to start filling the pipeline.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Email</th>
            <th>Status</th>
            <th>Source</th>
            <th>Assigned to</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>
                <a onClick={() => navigate(`/leads/${lead.id}`)} style={{ cursor: 'pointer', fontWeight: 600 }}>
                  {lead.fullName}
                </a>
              </td>
              <td>{lead.companyName || '—'}</td>
              <td>{lead.email}</td>
              <td>
                <span className={`badge ${statusTone[lead.status] || 'badge-neutral'}`}>
                  {lead.status}
                </span>
              </td>
              <td>{lead.source || '—'}</td>
              <td>{lead.assignedUserName || 'Unassigned'}</td>
              <td>
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/leads/edit/${lead.id}`)}>
                    Edit
                  </button>
                  {lead.status !== 'Converted' && (
                    <button className="btn btn-primary btn-sm" onClick={() => onConvert(lead.id)}>
                      Convert
                    </button>
                  )}
                  <button className="btn btn-danger btn-sm" onClick={() => onDelete(lead.id)}>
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
