import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeadForm from '../../components/leads/LeadForm';
import { leadApi } from '../../api/leadApi';

export default function CreateLead() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await leadApi.create(form);
      navigate('/leads');
    } catch {
      setError('Could not create this lead. Check the fields and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <span className="eyebrow">Leads</span>
          <h1>New lead</h1>
          <p className="subtitle">Add a prospect to your pipeline.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ maxWidth: 760 }}>
        {error && <div className="form-error-banner">{error}</div>}
        <LeadForm onSubmit={handleSubmit} submitting={submitting} />
      </div>
    </>
  );
}
