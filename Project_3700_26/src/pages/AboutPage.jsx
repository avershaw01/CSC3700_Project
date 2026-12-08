function AboutPage() {
    const date = "December 7, 2026"
    return (
        <main className="container py-4">
            <h1>About</h1>
            <p><strong>Authors:</strong> Gavin K. & Andre V.</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Version:</strong> 3.0.0</p>
        </main>
    );
}

export default AboutPage;