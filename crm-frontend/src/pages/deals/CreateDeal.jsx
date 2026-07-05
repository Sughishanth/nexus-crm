import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DealForm from '../../components/deals/DealForm';
import { dealApi } from '../../api/dealApi';
import { customerApi } from '../../api/customerApi';
import Loader from '../../components/common/Loader';

export default function CreateDeal() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loadingCustomers, setLoadingCustomers] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    customerApi
      .getAll()
      .then(setCustomers)
      .catch(() => setError('Could not load customers.'))
      .finally(() => setLoadingCustomers(false));
  }, []);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await dealApi.create(form);
      navigate('/deals');
    } catch {
      setError('Could not create this deal. Check the fields and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Deals</span>
          <h1>New deal</h1>
          <p className="subtitle">Log a new opportunity against a customer.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ maxWidth: 760 }}>
        {error && <div className="form-error-banner">{error}</div>}
        {loadingCustomers ? <Loader /> : <DealForm customers={customers} onSubmit={handleSubmit} submitting={submitting} />}
      </div>
    </>
  );
}
