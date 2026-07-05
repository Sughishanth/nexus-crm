import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '◆' },
  { to: '/leads', label: 'Leads', icon: '◎' },
  { to: '/customers', label: 'Customers', icon: '◈' },
  { to: '/deals', label: 'Deals', icon: '◇' },
];

const sidebarStyle = {
  width: 232,
  background: 'var(--sidebar-bg)',
  color: 'var(--sidebar-text)',
  display: 'flex',
  flexDirection: 'column',
  padding: '24px 16px',
  flexShrink: 0,
};

export default function Sidebar() {
  return (
    <aside style={sidebarStyle}>
      <div
        style={{
          fontFamily: 'var(--font-display)',
          color: '#fff',
          fontWeight: 700,
          fontSize: 19,
          padding: '0 12px 28px',
          letterSpacing: '-0.02em',
        }}
      >
        Nexus <span style={{ color: 'var(--primary)' }}>CRM</span>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 8,
              fontSize: 13.5,
              fontWeight: 600,
              color: isActive ? 'var(--sidebar-text-active)' : 'var(--sidebar-text)',
              background: isActive ? 'rgba(79,90,247,0.25)' : 'transparent',
            })}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div style={{ marginTop: 'auto', fontSize: 11.5, color: '#5C6389', padding: '0 12px' }}>
        Nexus CRM v1.0
      </div>
    </aside>
  );
}
