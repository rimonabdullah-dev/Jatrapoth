import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getReports } from '../services/report.js';
import { today } from '../utils/format.js';
import './AdminPages.css';

const rating = (average) => (average ? `${average} of 5` : 'No ratings');

// Quote every cell; a leading = + - @ is neutralised so spreadsheets do not run it as a formula.
const cell = (value) => {
  const text = String(value);
  return `"${(/^[=+\-@]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};

function download({ routes, buses }) {
  const lines = [
    ['Complaints by route'],
    ['Route', 'Complaints'],
    ...routes.map((r) => [r.route, r.count]),
    [],
    ['Penalty report: buses'],
    ['Bus', 'Route', 'Average rating', 'Complaints', 'Warnings'],
    ...buses.map((b) => [b.registration, b.route, rating(b.average), b.complaints, b.warnings]),
  ];
  const csv = lines.map((line) => line.map(cell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `jatrapoth-report-${today()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AdminReports() {
  const [report, setReport] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getReports().then((result) => {
      if (!cancelled) setReport(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!report) return <LoadingIndicator />;

  const most = Math.max(1, ...report.routes.map((r) => r.count));

  return (
    <div className="admin-page">
      <div className="admin-top">
        <h1 className="admin-title">Reports</h1>
        <Button className="admin-btn admin-btn--amber" onClick={() => download(report)}>Download report</Button>
      </div>

      <Card>
        <h2 className="admin-heading">Complaints by route (sample)</h2>
        {report.routes.length === 0 && <p className="admin-muted">No complaints yet.</p>}
        <ul className="admin-bars">
          {report.routes.map((r) => (
            <li key={r.route}>
              <strong>{r.route}</strong>
              <div>
                <div className={`admin-bar ${r.count === most ? 'admin-bar--top' : ''}`} style={{ width: `${(r.count / most) * 100}%` }} />
              </div>
              <span>{r.count}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="admin-heading">Penalty report: buses</h2>
        <div className="admin-table-wrap">
          <table className="admin-table admin-table--stack admin-table--labels">
            <thead>
              <tr>
                <th scope="col">Bus</th>
                <th scope="col">Route</th>
                <th scope="col">Average rating</th>
                <th scope="col">Complaints</th>
                <th scope="col">Warnings</th>
              </tr>
            </thead>
            <tbody>
              {report.buses.map((b) => (
                <tr key={b.id}>
                  <td>{b.registration}</td>
                  <td data-label="Route">{b.route}</td>
                  <td data-label="Rating">{rating(b.average)}</td>
                  <td data-label="Complaints">{b.complaints}</td>
                  <td data-label="Warnings">{b.warnings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
