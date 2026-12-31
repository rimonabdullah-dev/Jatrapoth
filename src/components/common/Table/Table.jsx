import './Table.css';

export default function Table({ columns = [], data = [], className = '', striped = true }) {
  return (
    <div className={`table-wrapper ${className}`.trim()}>
      <table className={`table ${striped ? 'table--striped' : ''}`}>
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i} className="table-cell">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, r) => (
            <tr key={r} className="table-row">
              {row.map((cell, c) => (
                <td key={c} className="table-cell">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
