export default function Home() {
  return (
    <div style={pageStyle}>
      <h1 style={{ color: '#15803d' }}>Welcome to the Home Page</h1>
      <p>This page is automatically wrapped by the Navbar and Footer defined in <code>layout.js</code>.</p>

    </div>
  );
}

const pageStyle = { maxWidth: '800px', margin: '0 auto', textAlign: 'center' };
const cardStyle = { marginTop: '30px', padding: '20px', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' };