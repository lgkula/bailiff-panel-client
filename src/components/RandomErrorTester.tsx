import { useState } from 'react';
import { getRandomError } from '../api/bailiffsApi';
import { ApiError } from '../types/api';
import { Alert } from './Alert';
import { LoadingIndicator } from './LoadingIndicator';

export function RandomErrorTester() {
  const [message, setMessage] = useState<string>('');
  const [type, setType] = useState<'success' | 'error' | 'info'>('info');
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    setIsLoading(true);
    setMessage('');
    const startedAt = performance.now();

    try {
      const response = await getRandomError();
      const duration = Math.round(performance.now() - startedAt);
      setType('success');
      setMessage(`${response.data.message} (${duration} ms)`);
    } catch (error) {
      const duration = Math.round(performance.now() - startedAt);
      setType('error');
      if (error instanceof ApiError) {
        setMessage(`${error.code ?? 'HTTP_ERROR'}: ${error.message} (${duration} ms)`);
      } else {
        setMessage(`Nieoczekiwany błąd (${duration} ms)`);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="panel random-panel" aria-labelledby="random-error-heading">
      <h2 id="random-error-heading">Losowy błąd API</h2>
      <button type="button" onClick={handleClick} disabled={isLoading}>
        Wywołaj endpoint
      </button>
      {isLoading ? <LoadingIndicator label="Oczekiwanie na odpowiedź..." /> : null}
      {message ? <Alert type={type} message={message} /> : null}
    </section>
  );
}
