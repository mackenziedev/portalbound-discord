function Login() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            textAlign: 'center'
        }}>
            <h1 style={{ fontSize: '3rem', marginBottom: '1rem', background: 'linear-gradient(to right, #5865F2, #A020F0)', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Portalbound</h1>
            <p style={{ color: '#9CA3AF', marginBottom: '2rem' }}>Staff Dashboard & Management System</p>

            <a href="/api/auth/discord" className="btn" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                Login with Discord
            </a>
        </div>
    );
}

export default Login;
