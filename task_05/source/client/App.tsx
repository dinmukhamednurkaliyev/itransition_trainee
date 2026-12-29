import { useState } from 'react';

// =============================================================================
// Health status
// =============================================================================

type ServerCheckStatus = 'unchecked' | 'checking' | 'passed' | 'failed';

// =============================================================================
// Application component
// =============================================================================

export default function App() {
  const [serverCheckStatus, setServerCheckStatus] = useState<ServerCheckStatus>('unchecked');

  async function checkServerHealth() {
    setServerCheckStatus('checking');

    try {
      const response = await fetch('/api/health');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setServerCheckStatus('passed');
    } catch {
      setServerCheckStatus('failed');
    }
  }

  return (
    <main className="container py-5">
      <h1>User Management</h1>
      <p className="text-body-secondary">Manage user accounts and their access.</p>

      <button
        type="button"
        className="btn btn-primary"
        disabled={serverCheckStatus === 'checking'}
        onClick={checkServerHealth}
      >
        {serverCheckStatus === 'checking' ? 'Checking...' : 'Check server'}
      </button>

      {serverCheckStatus === 'passed' && (
        <div className="alert alert-success mt-3" role="status">
          Server is available.
        </div>
      )}

      {serverCheckStatus === 'failed' && (
        <div className="alert alert-danger mt-3" role="alert">
          Server health check failed.
        </div>
      )}
    </main>
  );
}
