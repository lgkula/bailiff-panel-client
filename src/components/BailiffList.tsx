import type { Bailiff } from '../types/bailiff';

type BailiffListProps = {
  bailiffs: Bailiff[];
  selectedId?: string;
  onSelect: (bailiff: Bailiff) => void;
};

const statusLabels: Record<Bailiff['status'], string> = {
  active: 'Aktywny',
  suspended: 'Zawieszony',
  inactive: 'Nieaktywny',
};

const statusShortLabels: Record<Bailiff['status'], string> = {
  active: 'A',
  suspended: 'Z',
  inactive: 'N',
};

export function BailiffList({ bailiffs, selectedId, onSelect }: BailiffListProps) {
  if (bailiffs.length === 0) {
    return <p className="empty-state">Brak komorników dla podanych kryteriów.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <colgroup>
          <col className="name-column" />
          <col className="court-column" />
          <col className="contact-column" />
          <col className="status-column" />
        </colgroup>
        <caption>Lista komorników</caption>
        <thead>
          <tr>
            <th>Imię i nazwisko</th>
            <th>Sąd</th>
            <th>Kontakt</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bailiffs.map((bailiff) => (
            <tr
              key={bailiff.id}
              className={selectedId === bailiff.id ? 'selected-row' : undefined}
              onClick={() => onSelect(bailiff)}
            >
              <td>
                <button type="button" className="row-button" onClick={() => onSelect(bailiff)}>
                  {bailiff.firstName} {bailiff.lastName}
                </button>
                <span className="muted">{bailiff.officeAddress}</span>
              </td>
              <td>{bailiff.courtName}</td>
              <td>
                <span className="contact-text">{bailiff.email}</span>
                <span className="muted">{bailiff.phone}</span>
              </td>
              <td>
                <span
                  className={`status status-${bailiff.status}`}
                  title={statusLabels[bailiff.status]}
                  aria-label={statusLabels[bailiff.status]}
                >
                  {statusShortLabels[bailiff.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
