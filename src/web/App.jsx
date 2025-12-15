import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Moderation from './pages/Moderation';
import Tickets from './pages/Tickets';
import Whitelist from './pages/Whitelist';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/auth/user')
            .then(res => {
                if (res.ok) return res.json();
                throw new Error('Not logged in');
            })
            .then(data => setUser(data))
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;
    }

    return (
        <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
            <Route path="/login" element={<Login />} />

            {/* Protected Routes - In a real app we'd wrap this in a ProtectedRoute component */}
            <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
            <Route path="/moderation" element={user ? <Moderation user={user} /> : <Navigate to="/" />} />
            <Route path="/tickets" element={user ? <Tickets user={user} /> : <Navigate to="/" />} />
            <Route path="/whitelist" element={user ? <Whitelist user={user} /> : <Navigate to="/" />} />
        </Routes>
    );
}

export default App;
