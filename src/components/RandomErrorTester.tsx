import { useState } from 'react';
import { pullPublicData } from '../api/bailiffsApi';
import { Alert } from './Alert';
import { LoadingIndicator } from './LoadingIndicator';

export function RandomErrorTester() {
  const [message, setMessage] = useState<string>('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [isLoading, setIsLoading] = useState(false);
  const [dateFrom, setDateFrom] = useState('2026-01-01');
  const [dateTo, setDateTo] = useState('2026-01-31');

  async function handleClick() {
    setIsLoading(true);
    setMessage('');
    const startedAt = performance.now();

    try {
      const response = await pullPublicData({ dateFrom, dateTo });
      const duration = Math.round(performance.now() - startedAt);
      setType(response.status === 205 ? 'info' : 'error');
      setMessage(
        `HTTP ${response.status}: ${response.message} (${duration} ms)`,
      );
    } catch {
      const duration = Math.round(performance.now() - startedAt);
      setType('error');
      setMessage(`Nieoczekiwany błąd (${duration} ms)`);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      className="panel random-panel"
      aria-labelledby="random-error-heading"
    >
      <h2 id="random-error-heading">Publiczny rejestr komorników</h2>
      <label className="field">
        <span>Dane od dnia</span>
        <input
          type="date"
          value={dateFrom}
          onChange={(event) => setDateFrom(event.target.value)}
          disabled={isLoading}
        />
      </label>
      <label className="field">
        <span>do dnia</span>
        <input
          type="date"
          value={dateTo}
          onChange={(event) => setDateTo(event.target.value)}
          disabled={isLoading}
        />
      </label>
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
      >
        Pobierz dane z rejestru
      </button>
      {isLoading ? (
        <LoadingIndicator label="Oczekiwanie na odpowiedź..." />
      ) : null}
      {message ? (
        <Alert
          type={type}
          message={message}
        />
      ) : null}
    </section>
  );
}
