export default function CookiesPage() {
    return (
        <main className="container section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <h1 className="section-title">Cookies Policy</h1>
            <div className="content-wrapper" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <br />
                <h2>1. What are Cookies?</h2>
                <p>Cookies are small text files stored on your device when you visit a website.</p>
                <br />
                <h2>2. How We Use Cookies</h2>
                <p>This website uses minimal cookies to ensure proper functioning and to improve user experience. I do not use tracking cookies for advertising.</p>
                <br />
                <h2>3. Managing Cookies</h2>
                <p>You can choose to disable cookies through your browser settings, though this may affect some website functionality.</p>
            </div>
        </main>
    );
}
