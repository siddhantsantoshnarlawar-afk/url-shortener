
import { useState } from 'react';
import { fetchAnalytics } from '../services/api';

export default function Analytics() {
    const [input, setInput] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Extract shortCode from input (supports full URL or raw code)
    const extractCode = (value) => {
        if (!value) return '';

        // If full URL → extract last segment
        if (value.includes('/')) {
            return value.split('/').pop();
        }

        return value;
    };

    // Fetch analytics
    const handleFetch = async () => {
        const code = extractCode(input.trim());

        if (!code) return;

        setLoading(true);
        setError('');
        setData(null);

        try {
            const result = await fetchAnalytics(code);
            setData({ ...result, shortCode: code });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>Analytics</h2>

            <div className="form">
                <input
                    type="text"
                    placeholder="Enter short code or full URL"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <button onClick={handleFetch} disabled={loading}>
                    {loading ? 'Loading...' : 'Get Analytics'}
                </button>
            </div>

            {/* Error */}
            {error && <p className="error">{error}</p>}

            {/* Result */}
            {data && (
                <div className="result">
                    <p><strong>Short Code:</strong> {data.shortCode}</p>
                    <p><strong>Total Clicks:</strong> {data.totalClicks || 0}</p>
                </div>
            )}
        </div>
    );
}