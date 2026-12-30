import { createContext, useContext, useState } from 'react';
import { Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (name) => setUser({ name });
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  return (
    <div className="box">
      <h2>Login Required</h2>
      <p>Sign in as demo student to access the Protected Student Dashboard.</p>
      <button onClick={() => { login('Aarav Sharma'); navigate(from, { replace: true }); }}>
        Login as Aarav Sharma
      </button>
    </div>
  );
}

function StudentDashboard() {
  const { user, logout } = useAuth();
  return (
    <div className="box">
      <h2>Protected Student Dashboard</h2>
      <p>Welcome, <strong>{user.name}</strong>! You have access to grades and courses.</p>
      <button className="danger" onClick={logout}>Logout</button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <main className="container">
        <nav className="nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/dashboard">Student Dashboard (Protected)</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<div className="box"><h2>Home</h2><p>Public landing page. Try opening Student Dashboard without logging in.</p></div>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
        </Routes>
      </main>
    </AuthProvider>
  );
}
