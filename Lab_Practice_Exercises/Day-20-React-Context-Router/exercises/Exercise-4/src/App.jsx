import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';

function AuthPanel() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const [username, setUsername] = useState('aarav.sharma');

  if (isAuthenticated) {
    return (
      <div className="panel">
        <p>Signed in as <strong>{user.username}</strong> ({user.role}) at {user.loggedInAt}</p>
        <button className="danger" onClick={logout}>Logout</button>
      </div>
    );
  }

  return (
    <form className="panel" onSubmit={(e) => { e.preventDefault(); login(username, 'Admin'); }}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <button type="submit">Sign In</button>
    </form>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <main className="card">
        <h1>User Authentication Context</h1>
        <AuthPanel />
      </main>
    </AuthProvider>
  );
}
