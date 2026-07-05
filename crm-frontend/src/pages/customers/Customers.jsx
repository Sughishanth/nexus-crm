import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { customerApi } from '../../api/customerApi';
import CustomerTable from '../../components/customers/CustomerTable';
import Loader from '../../components/common/Loader';
import Pagination from '../../components/common/Pagination';
import { CUSTOMER_STATUSES, PAGE_SIZE } from '../../utils/constants';

export default function Customers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const fetchCustomers = useCallback(() => {
    setLoading(true);
    customerApi
      .getAll(statusFilter ? { status: statusFilter } : {})
      .then((data) => setCustomers(data))
      .catch(() => setError('Could not load customers.'))
      .finally(() => setLoading(false));
  }, [statusFilter]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this customer? Related deals will also be removed.')) return;
    try {
      await customerApi.delete(id);
      setCustomers((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert('Could not delete this customer.');
    }
  };

  const totalPages = Math.max(1, Math.ceil(customers.length / PAGE_SIZE));
  const paginatedCustomers = customers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Accounts</span>
          <h1>Customers</h1>
          <p className="subtitle">Everyone who's converted from a lead or been added directly.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/create')}>
          + New customer
        </button>
      </div>

      <div className="toolbar">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {CUSTOMER_STATUSES.map((s) => (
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
            <CustomerTable customers={paginatedCustomers} onDelete={handleDelete} />
            <div style={{ padding: '0 16px 16px' }}>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        )}
      </div>
    </>
  );
}
