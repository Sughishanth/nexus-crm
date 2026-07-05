import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LeadForm from '../../components/leads/LeadForm';
import LeadDetails from '../../components/leads/LeadDetails';
import Loader from '../../components/common/Loader';
import { leadApi } from '../../api/leadApi';

export default function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    leadApi
      .getById(id)
      .then(setLead)
      .catch(() => setError('Could not load this lead.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await leadApi.update(id, form);
      navigate('/leads');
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
          <span className="eyebrow">Leads</span>
          <h1>Edit lead</h1>
          <p className="subtitle">Update details or move this lead through the pipeline.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, alignItems: 'start' }}>
        <div className="card card-pad">
          {error && <div className="form-error-banner">{error}</div>}
          {lead && <LeadForm initialData={lead} onSubmit={handleSubmit} submitting={submitting} isEdit />}
        </div>
        <LeadDetails lead={lead} />
      </div>
    </>
  );
}
