const statusTone = {
  New: 'badge-primary',
  Contacted: 'badge-accent',
  Qualified: 'badge-success',
  Lost: 'badge-danger',
  Converted: 'badge-neutral',
};

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
      <span style={{ color: 'var(--ink-soft)', fontSize: 13 }}>{label}</span>
      <span style={{ fontWeight: 600, fontSize: 13.5 }}>{value || '—'}</span>
    </div>
  );
}

export default function LeadDetails({ lead }) {
  if (!lead) return null;

  return (
    <div className="card card-pad">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h2 style={{ fontSize: 19 }}>{lead.fullName}</h2>
        <span className={`badge ${statusTone[lead.status] || 'badge-neutral'}`}>{lead.status}</span>
      </div>
      <Row label="Email" value={lead.email} />
      <Row label="Phone" value={lead.phone} />
      <Row label="Company" value={lead.companyName} />
      <Row label="Source" value={lead.source} />
      <Row label="Assigned to" value={lead.assignedUserName || 'Unassigned'} />
      <Row label="Created" value={new Date(lead.createdAt).toLocaleString()} />
      {lead.updatedAt && <Row label="Last updated" value={new Date(lead.updatedAt).toLocaleString()} />}
      {lead.notes && (
        <div style={{ marginTop: 16 }}>
          <span style={{ color: 'var(--ink-soft)', fontSize: 13 }}>Notes</span>
          <p style={{ marginTop: 6, fontSize: 13.5, lineHeight: 1.6 }}>{lead.notes}</p>
        </div>
      )}
    </div>
  );
}
