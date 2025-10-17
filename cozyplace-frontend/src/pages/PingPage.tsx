import { useEffect, useState } from 'react';
import { pingApi } from '../api/client';

export default function PingPage() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    setLoading(true);
    pingApi()
      .then((data) => setResult(data))
      .catch((e) => setError(e?.message ?? 'Unknown error'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>API Ping Test</h2>
      {loading && <p>Loading...</p>}
      {!loading && !!error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      {!loading && !error && <p>Response: {result}</p>}
    </div>
  );
}
