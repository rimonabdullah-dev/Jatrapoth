import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { getFareRates, addFareRate } from '../services/fare.js';
import './AdminPages.css';

const empty = { perKm: '', minimum: '', effectiveFrom: '' };
const taka = (n) => `৳${Number.isInteger(n) ? n : n.toFixed(2)}`;
const longDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function AdminFareRate() {
  const [rates, setRates] = useState(null);
  const [values, setValues] = useState(empty);
  const [note, setNote] = useState({});

  useEffect(() => {
    let cancelled = false;
    getFareRates().then((result) => {
      if (!cancelled) setRates(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!rates) return <LoadingIndicator />;

  const field = (key) => ({
    value: values[key],
    onChange: (e) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setNote({});
    },
  });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await addFareRate(values);
      setRates(await getFareRates());
      setValues(empty);
      setNote({ done: `New rate saved. It applies from ${longDate(values.effectiveFrom)}.` });
    } catch (err) {
      setNote({ error: err.message });
    }
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Fare rate</h1>

      <div className="admin-two">
        <Card className="admin-rate">
          <p>Current rate per km (sample)</p>
          <p className="admin-rate-value">৳{rates.current.perKm.toFixed(2)}</p>
          <p>Minimum fare {taka(rates.current.minimum)}</p>
        </Card>

        <Card>
          <form className="admin-form" onSubmit={submit} noValidate>
            <h2 className="admin-heading">Set a new rate</h2>
            <Input id="per-km" label="Per km (৳)" type="number" {...field('perKm')} />
            <Input id="minimum" label="Minimum fare (৳)" type="number" {...field('minimum')} />
            <Input id="effective" label="Effective from" type="date" {...field('effectiveFrom')} />
            {note.error && <p className="admin-error" role="alert">{note.error}</p>}
            {note.done && <p className="admin-success" role="status">{note.done}</p>}
            <Button type="submit" className="admin-btn admin-btn--amber admin-btn--wide">Save new rate</Button>
          </form>
        </Card>
      </div>

      <Card className="admin-card-table">
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th scope="col">Effective from (sample)</th>
                <th scope="col">Per km</th>
                <th scope="col">Minimum</th>
              </tr>
            </thead>
            <tbody>
              {rates.history.map((r) => (
                <tr key={r.effectiveFrom}>
                  <td>{longDate(r.effectiveFrom)}</td>
                  <td>৳{r.perKm.toFixed(2)}</td>
                  <td>{taka(r.minimum)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
