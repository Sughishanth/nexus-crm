import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomerForm from '../../components/customers/CustomerForm';
import { customerApi } from '../../api/customerApi';

export default function CreateCustomer() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await customerApi.create(form);
      navigate('/customers');
    } catch {
      setError('Could not create this customer. Check the fields and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Customers</span>
          <h1>New customer</h1>
          <p className="subtitle">Add an account directly to your customer base.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ maxWidth: 760 }}>
        {error && <div className="form-error-banner">{error}</div>}
        <CustomerForm onSubmit={handleSubmit} submitting={submitting} />
      </div>
    </>
  );
}
