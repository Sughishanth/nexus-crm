import { useState } from 'react';
import { CUSTOMER_STATUSES } from '../../utils/constants';

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  address: '',
  status: 'Active',
};

export default function CustomerForm({ initialData, onSubmit, submitting, isEdit = false }) {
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

        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="address">Address</label>
          <input id="address" name="address" value={form.address || ''} onChange={handleChange} placeholder="123 Market St, San Francisco, CA" />
        </div>

        {isEdit && (
          <div className="field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {CUSTOMER_STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : isEdit ? 'Save changes' : 'Create customer'}
        </button>
      </div>
    </form>
  );
}
