import { useNavigate } from 'react-router-dom';

export default function CustomerTable({ customers, onDelete }) {
  const navigate = useNavigate();

  if (!customers.length) {
    return (
      <div className="empty-state">
        <h3>No customers yet</h3>
        <p>Convert a lead or add a customer directly to get started.</p>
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
            <th>Phone</th>
            <th>Status</th>
            <th>Deals</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td style={{ fontWeight: 600 }}>{c.fullName}</td>
              <td>{c.companyName || '—'}</td>
              <td>{c.email}</td>
              <td>{c.phone || '—'}</td>
              <td>
                <span className={`badge ${c.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>
                  {c.status}
                </span>
              </td>
              <td>{c.totalDeals}</td>
              <td>
                <div className="row-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/customers/edit/${c.id}`)}>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => onDelete(c.id)}>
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
