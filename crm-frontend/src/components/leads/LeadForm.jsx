import { useState } from 'react';
import { LEAD_STATUSES, LEAD_SOURCES } from '../../utils/constants';

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  status: 'New',
  source: '',
  notes: '',
};

export default function LeadForm({ initialData, onSubmit, submitting, isEdit = false }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Jane Cooper" />
          {errors.fullName && <span className="error-text">{errors.fullName}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@company.com" />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" value={form.phone || ''} onChange={handleChange} placeholder="+1 555 000 1234" />
        </div>

        <div className="field">
          <label htmlFor="companyName">Company</label>
          <input id="companyName" name="companyName" value={form.companyName || ''} onChange={handleChange} placeholder="Acme Inc." />
        </div>

        <div className="field">
          <label htmlFor="source">Source</label>
          <select id="source" name="source" value={form.source || ''} onChange={handleChange}>
            <option value="">Select source</option>
            {LEAD_SOURCES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {isEdit && (
          <div className="field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}

        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" value={form.notes || ''} onChange={handleChange} placeholder="Additional context about this lead..." />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : isEdit ? 'Save changes' : 'Create lead'}
        </button>
      </div>
    </form>
  );
}
