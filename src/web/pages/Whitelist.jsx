import Layout from '../components/Layout';

function Whitelist({ user }) {
    return (
        <Layout user={user} title="Whitelist Applications">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span style={{ fontWeight: 'bold' }}>Jojo</span>
                        <span style={{ color: '#9CA3AF', fontSize: '0.8rem' }}>2 min ago</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#ccc', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                        I have played Minecraft since 2011 and I really like building castles. I promise to follow the rules!
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn" style={{ flex: 1, background: '#57F287', color: 'black' }}>Approve</button>
                        <button className="btn" style={{ flex: 1, background: '#ED4245' }}>Deny</button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default Whitelist;
