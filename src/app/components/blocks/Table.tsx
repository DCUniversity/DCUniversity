import type { TableRow } from '../../../types/slide';
import { Runs } from './Runs';

// A table: the header row, then the other rows.
export function Table({ header, rows }: { header: TableRow; rows: TableRow[] }) {
  return (
    <table className="slide-table">
      <thead>
        <tr>
          {header.map((cell, index) => (
            <th key={index}>
              <Runs runs={cell} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, index) => (
              <td key={index}>
                <Runs runs={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
