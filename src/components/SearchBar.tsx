import { FormEvent, useState } from 'react';

type SearchBarProps = {
  initialValue: string;
  disabled?: boolean;
  onSearch: (value: string) => void;
  onClear: () => void;
};

export function SearchBar({ initialValue, disabled, onSearch, onClear }: SearchBarProps) {
  const [value, setValue] = useState(initialValue);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(value);
  }

  function handleClear() {
    setValue('');
    onClear();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <label htmlFor="search">Szukaj komornika</label>
      <div className="search-controls">
        <input
          id="search"
          name="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Nazwisko, sąd, miasto, status..."
          disabled={disabled}
        />
        <button type="submit" disabled={disabled}>
          Szukaj
        </button>
        <button type="button" className="secondary" onClick={handleClear} disabled={disabled}>
          Wyczyść
        </button>
      </div>
    </form>
  );
}
