import Layout from '../components/Layout';

function Moderation({ user }) {
    return (
        <Layout user={user} title="Moderation Panel">
            <div className="card">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                    <input className="input" placeholder="Search user by ID or Name..." style={{ margin: 0 }} />
                    <button className="btn">Search</button>
                </div>

                <div style={{ padding: '2rem', textAlign: 'center', border: '1px dashed #2D2C35', borderRadius: '8px', color: '#9CA3AF' }}>
                    Search for a user to manage punishments and view history.
                </div>
            </div>
        </Layout>
    );
}

export default Moderation;
