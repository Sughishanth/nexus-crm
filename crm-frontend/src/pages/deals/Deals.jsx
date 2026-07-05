import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { dealApi } from '../../api/dealApi';
import DealTable from '../../components/deals/DealTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { DEAL_STAGES, DEAL_STAGE_LABELS, PAGE_SIZE } from '../../utils/constants';

export default function Deals() {
  const navigate = useNavigate();
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stageFilter, setStageFilter] = useState('');
  const [page, setPage] = useState(1);

  const fetchDeals = useCallback(() => {
    setLoading(true);
    dealApi
      .getAll(stageFilter ? { stage: stageFilter } : {})
      .then((data) => setDeals(data))
      .catch(() => setError('Could not load deals.'))
      .finally(() => setLoading(false));
  }, [stageFilter]);

  useEffect(() => {
    fetchDeals();
  }, [fetchDeals]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this deal? This cannot be undone.')) return;
    try {
      await dealApi.delete(id);
      setDeals((prev) => prev.filter((d) => d.id !== id));
    } catch {
      alert('Could not delete this deal.');
    }
  };

  const totalPages = Math.max(1, Math.ceil(deals.length / PAGE_SIZE));
  const paginatedDeals = deals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Revenue</span>
          <h1>Deals</h1>
          <p className="subtitle">Track opportunities from prospecting through close.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/deals/create')}>
          + New deal
        </button>
      </div>

      <div className="toolbar">
        <select value={stageFilter} onChange={(e) => { setStageFilter(e.target.value); setPage(1); }}>
          <option value="">All stages</option>
          {DEAL_STAGES.map((s) => (
            <option key={s} value={s}>{DEAL_STAGE_LABELS[s]}</option>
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
            <DealTable deals={paginatedDeals} onDelete={handleDelete} />
            <div style={{ padding: '0 16px 16px' }}>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
