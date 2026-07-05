import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CustomerForm from '../../components/customers/CustomerForm';
import Loader from '../../components/common/Loader';
import { customerApi } from '../../api/customerApi';

export default function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    customerApi
      .getById(id)
      .then(setCustomer)
      .catch(() => setError('Could not load this customer.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await customerApi.update(id, form);
      navigate('/customers');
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
          <span className="eyebrow">Customers</span>
          <h1>Edit customer</h1>
          <p className="subtitle">Update this account's details.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ maxWidth: 760 }}>
        {error && <div className="form-error-banner">{error}</div>}
        {customer && <CustomerForm initialData={customer} onSubmit={handleSubmit} submitting={submitting} isEdit />}
      </div>
    </>
  );
}
