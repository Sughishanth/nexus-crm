import { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const navbarStyle = {
  height: 64,
  borderBottom: '1px solid var(--border)',
  background: 'var(--paper-raised)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: '0 32px',
  flexShrink: 0,
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={navbarStyle}>
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '6px 8px',
            borderRadius: 8,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'var(--primary-tint)',
              color: 'var(--primary-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 12.5,
            }}
          >
            {initials}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{user?.fullName}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-soft)' }}>{user?.role}</div>
          </div>
        </button>
        {open && (
          <div
            className="card"
            style={{
              position: 'absolute',
              right: 0,
              top: 48,
              minWidth: 160,
              padding: 6,
              zIndex: 20,
            }}
          >
            <button
              onClick={handleLogout}
              className="btn btn-ghost"
              style={{ width: '100%', justifyContent: 'flex-start' }}
            >
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
