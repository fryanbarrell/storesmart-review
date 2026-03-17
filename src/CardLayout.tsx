import { Outlet } from 'react-router-dom';

export default function CardLayout() {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f1f5f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
    }}>
      <Outlet />
    </div>
  );
}
