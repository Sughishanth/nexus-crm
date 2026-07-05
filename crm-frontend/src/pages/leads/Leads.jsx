import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadApi } from '../../api/leadApi';
import LeadTable from '../../components/leads/LeadTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { LEAD_STATUSES, PAGE_SIZE } from '../../utils/constants';

export default function Leads() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const fetchLeads = useCallback(() => {
    setLoading(true);
    leadApi
      .getAll(statusFilter ? { status: statusFilter } : {})
      .then((data) => setLeads(data))
      .catch(() => setError('Could not load leads.'))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead? This cannot be undone.')) return;
    try {
      await leadApi.delete(id);
      setLeads((prev) => prev.filter((l) => l.id !== id));
    } catch {
      alert('Could not delete this lead.');
    }
  };

  const handleConvert = async (id) => {
    if (!window.confirm('Convert this lead into a customer?')) return;
    try {
      await leadApi.convertToCustomer(id);
      fetchLeads();
    } catch {
      alert('Could not convert this lead.');
    }
  };

  const totalPages = Math.max(1, Math.ceil(leads.length / PAGE_SIZE));
  const paginatedLeads = leads.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Pipeline</span>
          <h1>Leads</h1>
          <p className="subtitle">Track and qualify prospects before they become customers.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/leads/create')}>
          + New lead
        </button>
      </div>

      <div className="toolbar">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <div className="spacer" />
      </div>

      <div className="card">
        {loading ? (
          <Loader />
        ) : error ? (
          <div className="form-error-banner" style={{ margin: 20 }}>{error}</div>
        ) : (
          <>
            <LeadTable leads={paginatedLeads} onDelete={handleDelete} onConvert={handleConvert} />
            <div style={{ padding: '0 16px 16px' }}>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
