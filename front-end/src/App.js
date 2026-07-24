import UrlForm from './components/UrlForm';
import Analytics from './components/Analytics';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>URL Shortener</h1>
        <p className="subtitle">
          Fast, scalable URL shortening with analytics
        </p>
      </header>

      <main className="app-content">
        <section className="section">
          <UrlForm />
        </section>

        <section className="section">
          <Analytics />
        </section>
      </main>
    </div>
  );
}

export default App;