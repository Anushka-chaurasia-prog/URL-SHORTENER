'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');
    setCopied(false);
    
    if (!url) {
      setError('Please enter a URL');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to shorten URL');
      }

      // the origin is inferred from window location
      setShortUrl(`${window.location.origin}/${data.shortId}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <main className="container">
        <div className="hero">
          <h1>Shortyn</h1>
          <p className="subtitle">Premium URL shortener. Elevate your links.</p>

          <form onSubmit={handleSubmit} className="input-group">
            <input
              type="url"
              placeholder="Paste your long URL here... e.g. https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <div className="loader"></div>
                  Shortening...
                </>
              ) : (
                'Shorten URL'
              )}
            </button>
          </form>

          {error && (
            <div className="error-msg">
              {error}
            </div>
          )}

          {shortUrl && (
            <div className="result-card">
              <span className="result-header">Your shortened link is ready</span>
              <div className="url-display">
                <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="url-text">
                  {shortUrl}
                </a>
                <button onClick={copyToClipboard} className="copy-btn">
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
