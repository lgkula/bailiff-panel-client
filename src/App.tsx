import { useEffect, useState } from 'react';
import { createBailiff, getBailiffs, updateBailiff } from './api/bailiffsApi';
import { Alert } from './components/Alert';
import { BailiffForm } from './components/BailiffForm';
import { BailiffList } from './components/BailiffList';
import { LoadingIndicator } from './components/LoadingIndicator';
import { RandomErrorTester } from './components/RandomErrorTester';
import { SearchBar } from './components/SearchBar';
import { ApiError } from './types/api';
import type { Bailiff, BailiffInput } from './types/bailiff';

type AlertState = {
  type: 'success' | 'error' | 'info';
  message: string;
};

export default function App() {
  const [bailiffs, setBailiffs] = useState<Bailiff[]>([]);
  const [selectedBailiff, setSelectedBailiff] = useState<Bailiff | undefined>();
  const [search, setSearch] = useState('');
  const [listLoading, setListLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [alert, setAlert] = useState<AlertState | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string> | undefined>();

  useEffect(() => {
    void loadBailiffs('');
  }, []);

  async function loadBailiffs(searchValue: string) {
    setListLoading(true);
    setAlert(null);

    try {
      const response = await getBailiffs(searchValue);
      setBailiffs(response.data);
      setSearch(searchValue);
    } catch (error) {
      setAlert({ type: 'error', message: errorMessage(error) });
    } finally {
      setListLoading(false);
    }
  }

  async function handleSubmit(values: BailiffInput, id?: string) {
    setSubmitLoading(true);
    setAlert(null);
    setFieldErrors(undefined);

    try {
      const response = id ? await updateBailiff(id, values) : await createBailiff(values);
      setSelectedBailiff(response.data);
      setAlert({ type: 'success', message: id ? 'Dane komornika zostały zaktualizowane.' : 'Komornik został dodany.' });
      await loadBailiffs(search);
    } catch (error) {
      if (error instanceof ApiError) {
        setFieldErrors(error.fields);
      }
      setAlert({ type: 'error', message: errorMessage(error) });
    } finally {
      setSubmitLoading(false);
    }
  }

  function handleSelect(bailiff: Bailiff) {
    setSelectedBailiff(bailiff);
    setFieldErrors(undefined);
    setAlert({ type: 'info', message: `Wybrano rekord: ${bailiff.firstName} ${bailiff.lastName}.` });
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Rekrutacja QA / Test Automation</p>
          <h1>Panel komornika</h1>
        </div>
        <span className="api-pill">REST API</span>
      </header>

      {alert ? <Alert type={alert.type} message={alert.message} /> : null}

      <section className="content-grid">
        <div className="panel list-panel">
          <div className="panel-heading">
            <h2>Komornicy</h2>
            <span className="count">{bailiffs.length}</span>
          </div>
          <SearchBar initialValue={search} disabled={listLoading} onSearch={loadBailiffs} onClear={() => void loadBailiffs('')} />
          {listLoading ? <LoadingIndicator label="Pobieranie listy..." /> : <BailiffList bailiffs={bailiffs} selectedId={selectedBailiff?.id} onSelect={handleSelect} />}
        </div>

        <div className="side-stack">
          <BailiffForm
            selectedBailiff={selectedBailiff}
            apiFieldErrors={fieldErrors}
            isSubmitting={submitLoading}
            onSubmit={handleSubmit}
            onCancelEdit={() => {
              setSelectedBailiff(undefined);
              setFieldErrors(undefined);
            }}
          />
          <RandomErrorTester />
        </div>
      </section>
    </main>
  );
}

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const prefix = error.status ? `HTTP ${error.status}` : error.code;
    return `${prefix}: ${error.message}`;
  }

  return 'Wystąpił nieoczekiwany błąd.';
}
