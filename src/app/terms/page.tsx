export default function TermsPage() {
    return (
        <main className="container section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <h1 className="section-title">Terms of Service</h1>
            <div className="content-wrapper" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <br />
                <h2>1. Agreement</h2>
                <p>By accessing this website, you agree to be bound by these Terms of Service.</p>
                <br />
                <h2>2. Intellectual Property</h2>
                <p>The content on this website, including text, graphics, and code, is my property and is protected by copyright laws.</p>
                <br />
                <h2>3. Disclaimer</h2>
                <p>The materials on this website are provided on an 'as is' basis. I make no warranties, expressed or implied.</p>
                <br />
                <h2>4. Limitations</h2>
                <p>In no event shall I be liable for any damages arising out of the use or inability to use the materials on this website.</p>
            </div>
        </main>
    );
}
