import { Link, useLocation } from 'react-router-dom';

function Layout({ children, user, title }) {
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', label: 'Overview', icon: '📊' },
        { path: '/moderation', label: 'Moderation', icon: '🛡️' },
        { path: '/tickets', label: 'Tickets', icon: '🎫' },
        { path: '/whitelist', label: 'Whitelist', icon: '📝' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                background: '#1B1A21',
                borderRight: '1px solid #2D2C35',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem', paddingLeft: '0.5rem' }}>
                    Portal<span style={{ color: '#5865F2' }}>bound</span>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    {navItems.map(item => (
                        <Link
                            key={item.path}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                background: location.pathname === item.path ? '#5865F2' : 'transparent',
                                opacity: location.pathname === item.path ? 1 : 0.7,
                                transition: 'all 0.2s'
                            }}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div style={{
                    marginTop: 'auto',
                    borderTop: '1px solid #2D2C35',
                    paddingTop: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#5865F2' }}>
                        {/* Avatar placeholder */}
                    </div>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                        <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{user.username}</div>
                        <div style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>Staff Member</div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '1.8rem' }}>{title}</h1>
                </header>
                {children}
            </main>
        </div>
    );
}

export default Layout;
