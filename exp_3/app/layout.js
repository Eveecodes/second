import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={styles.body}>

        <nav style={styles.navbar}>
          <div style={styles.logo}>AIML</div>
          <div style={styles.links}>
            <Link href="/" style={styles.link}>Home</Link>
            <Link href="/about" style={styles.link}>About</Link>
          </div>
        </nav>

        <main style={styles.main}>
          {children}
        </main>

        <footer style={styles.footer}>
          FST practicals 2026
        </footer>

      </body>
    </html>
  );
}

// Simple Inline Styles for Layout
const styles = {
  body: { margin: 0, padding: 0, fontFamily: 'Arial, sans-serif', backgroundColor: '#f0fdf4' }, // Pastel Green Bg
  navbar: { display: 'flex', justifyContent: 'space-between', padding: '15px 40px', backgroundColor: '#ffffff', borderBottom: '3px solid #bbf7d0' },
  logo: { fontWeight: 'bold', fontSize: '20px', color: '#166534' },
  links: { display: 'flex', gap: '20px' },
  link: { textDecoration: 'none', color: '#333', fontWeight: '500' },
  main: { minHeight: '80vh', padding: '40px' },
  footer: { textAlign: 'center', padding: '20px', backgroundColor: '#1e293b', color: 'white' }
};