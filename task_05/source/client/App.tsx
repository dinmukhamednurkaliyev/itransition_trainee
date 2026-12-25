import { useState } from 'react';

// =============================================================================
// Connection state
// =============================================================================

type ConnectionStatus = 'idle' | 'loading' | 'success' | 'error';

// =============================================================================
// Application
// =============================================================================

export default function App() {
  const [status, setStatus] = useState<ConnectionStatus>('idle');

  async function checkServer() {
    setStatus('loading');

    try {
      const response = await fetch('/api/health');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <main className="container py-5">
      <h1>User Management</h1>
      <p className="text-body-secondary">Manage user accounts and their access.</p>

      <button
        type="button"
        className="btn btn-primary"
        disabled={status === 'loading'}
        onClick={checkServer}
      >
        {status === 'loading' ? 'Checking...' : 'Check server'}
      </button>

      {status === 'success' && (
        <div className="alert alert-success mt-3" role="status">
          Server is available.
        </div>
      )}

      {status === 'error' && (
        <div className="alert alert-danger mt-3" role="alert">
          Unable to connect to the server.
        </div>
      )}
    </main>
  );
}
