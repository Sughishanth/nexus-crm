import { useState } from 'react';
import { DEAL_STAGES, DEAL_STAGE_LABELS } from '../../utils/constants';

const emptyForm = {
  title: '',
  amount: '',
  stage: 'Prospecting',
  probability: 10,
  expectedCloseDate: '',
  notes: '',
  customerId: '',
};

export default function DealForm({ initialData, customers = [], onSubmit, submitting, isEdit = false }) {
  const [form, setForm] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Deal title is required.';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount.';
    if (!isEdit && !form.customerId) errs.customerId = 'Select a customer.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      amount: Number(form.amount),
      probability: Number(form.probability),
      customerId: form.customerId ? Number(form.customerId) : undefined,
      expectedCloseDate: form.expectedCloseDate || null,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="title">Deal title</label>
          <input id="title" name="title" value={form.title} onChange={handleChange} placeholder="Annual license renewal" />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="field">
          <label htmlFor="amount">Amount (USD)</label>
          <input id="amount" name="amount" type="number" min="0" step="0.01" value={form.amount} onChange={handleChange} placeholder="15000" />
          {errors.amount && <span className="error-text">{errors.amount}</span>}
        </div>

        {!isEdit && (
          <div className="field">
            <label htmlFor="customerId">Customer</label>
            <select id="customerId" name="customerId" value={form.customerId} onChange={handleChange}>
              <option value="">Select customer</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.fullName} {c.companyName ? `— ${c.companyName}` : ''}</option>
              ))}
            </select>
            {errors.customerId && <span className="error-text">{errors.customerId}</span>}
          </div>
        )}

        <div className="field">
          <label htmlFor="stage">Stage</label>
          <select id="stage" name="stage" value={form.stage} onChange={handleChange}>
            {DEAL_STAGES.map((s) => (
              <option key={s} value={s}>{DEAL_STAGE_LABELS[s]}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="probability">Probability (%)</label>
          <input id="probability" name="probability" type="number" min="0" max="100" value={form.probability} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="expectedCloseDate">Expected close date</label>
          <input id="expectedCloseDate" name="expectedCloseDate" type="date" value={form.expectedCloseDate ? form.expectedCloseDate.substring(0, 10) : ''} onChange={handleChange} />
        </div>

        <div className="field" style={{ gridColumn: '1 / -1' }}>
          <label htmlFor="notes">Notes</label>
          <textarea id="notes" name="notes" value={form.notes || ''} onChange={handleChange} placeholder="Deal context, blockers, next steps..." />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : isEdit ? 'Save changes' : 'Create deal'}
        </button>
      </div>
    </form>
  );
}
