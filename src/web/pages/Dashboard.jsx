import Layout from '../components/Layout';

function Dashboard({ user }) {
    return (
        <Layout user={user} title="Overview">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <h3 style={{ color: '#9CA3AF', marginBottom: '0.5rem' }}>Player Count</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>124</div>
                    <div style={{ color: '#57F287', fontSize: '0.9rem' }}>+12% from yesterday</div>
                </div>

                <div className="card">
                    <h3 style={{ color: '#9CA3AF', marginBottom: '0.5rem' }}>Open Tickets</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>5</div>
                    <div style={{ color: '#FEE75C', fontSize: '0.9rem' }}>2 high priority</div>
                </div>

                <div className="card">
                    <h3 style={{ color: '#9CA3AF', marginBottom: '0.5rem' }}>Pending Applications</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>18</div>
                    <div style={{ color: '#5865F2', fontSize: '0.9rem' }}>Requires review</div>
                </div>
            </div>

            <div className="card" style={{ marginTop: '2rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Recent System Logs</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[1, 2, 3].map(i => (
                        <div key={i} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '0.9rem' }}>
                            <span style={{ color: '#9CA3AF', marginRight: '1rem' }}>10:4{i} AM</span>
                            <span>System auto-backup completed successfully.</span>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}

export default Dashboard;
