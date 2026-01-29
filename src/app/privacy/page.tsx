export default function PrivacyPage() {
    return (
        <main className="container section" style={{ paddingTop: '100px', minHeight: '100vh' }}>
            <h1 className="section-title">Privacy Policy</h1>
            <div className="content-wrapper" style={{ color: 'var(--color-text-secondary)', lineHeight: '1.8' }}>
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <br />
                <h2>1. Introduction</h2>
                <p>Welcome to my portfolio. I respect your privacy and am committed to protecting your personal data.</p>
                <br />
                <h2>2. Data Collection</h2>
                <p>This site collects minimal data. If you use the contact form, I collect your name, email, and message to respond to your inquiry.</p>
                <br />
                <h2>3. Usage of Data</h2>
                <p>The information collected is used solely for communication purposes. I do not sell or share your data with third parties.</p>
                <br />
                <h2>4. Contact</h2>
                <p>If you have any questions about this policy, please contact me at Aitbensekkour@gmail.com.</p>
            </div>
        </main>
    );
}
