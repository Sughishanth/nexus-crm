import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DealForm from '../../components/deals/DealForm';
import Loader from '../../components/common/Loader';
import { dealApi } from '../../api/dealApi';

export default function EditDeal() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deal, setDeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    dealApi
      .getById(id)
      .then(setDeal)
      .catch(() => setError('Could not load this deal.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await dealApi.update(id, form);
      navigate('/deals');
    } catch {
      setError('Could not save changes. Check the fields and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Deals</span>
          <h1>Edit deal</h1>
          <p className="subtitle">Update stage, amount, or expected close date.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ maxWidth: 760 }}>
        {error && <div className="form-error-banner">{error}</div>}
        {deal && <DealForm initialData={deal} onSubmit={handleSubmit} submitting={submitting} isEdit />}
      </div>
    </>
  );
}
