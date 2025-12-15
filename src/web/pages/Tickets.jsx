import Layout from '../components/Layout';

function Tickets({ user }) {
    return (
        <Layout user={user} title="Support Tickets">
            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid #2D2C35', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>ID</th>
                            <th style={{ padding: '1rem' }}>User</th>
                            <th style={{ padding: '1rem' }}>Subject</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                            <td style={{ padding: '1rem' }}>#1024</td>
                            <td style={{ padding: '1rem' }}>Notch</td>
                            <td style={{ padding: '1rem' }}>I lost my diamonds</td>
                            <td style={{ padding: '1rem' }}><span style={{ color: '#FEE75C' }}>Open</span></td>
                            <td style={{ padding: '1rem' }}><button className="btn" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>View</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}

export default Tickets;
