import { useState, useCallback } from 'react';
import { createShortUrl } from '../services/api';

export default function UrlForm() {
    const [form, setForm] = useState({
        url: '',
        customAlias: '',
        expiresAt: ''
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Handle input changes
    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }, []);

    // Submit handler
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const payload = {
                url: form.url,
                customAlias: form.customAlias || undefined,
                expiresAt: form.expiresAt || undefined
            };

            const data = await createShortUrl(payload);
            setResult(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    //  Copy short URL
    const handleCopy = () => {
        if (!result?.shortCode) return;

        const shortUrl = `${process.env.REACT_APP_API_URL}/${result.shortCode}`;
        navigator.clipboard.writeText(shortUrl);
    };

    return (
        <div className="card">
            <h2>Create Short URL</h2>

            <form onSubmit={handleSubmit} className="form">
                <input
                    type="text"
                    name="url"
                    placeholder="Enter long URL"
                    value={form.url}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="customAlias"
                    placeholder="Custom alias (optional)"
                    value={form.customAlias}
                    onChange={handleChange}
                />

                <input
                    type="datetime-local"
                    name="expiresAt"
                    value={form.expiresAt}
                    onChange={handleChange}
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating...' : 'Shorten URL'}
                </button>
            </form>

            {/* Error */}
            {error && <p className="error">{error}</p>}

            {/* Result */}
            {result && (
                <div className="result">
                    <p>
                        Short URL:
                        <a
                            href={`${process.env.REACT_APP_API_URL}/${result.shortCode}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {process.env.REACT_APP_API_URL}/{result.shortCode}
                        </a>
                    </p>

                    <button onClick={handleCopy}>
                        Copy to Clipboard
                    </button>
                </div>
            )}
        </div>
    );
}