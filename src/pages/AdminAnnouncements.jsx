import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import Input from '../components/common/Input/Input.jsx';
import Select from '../components/common/Select/Select.jsx';
import Textarea from '../components/common/Textarea/Textarea.jsx';
import Button from '../components/common/Button/Button.jsx';
import LoadingIndicator from '../components/common/LoadingIndicator/LoadingIndicator.jsx';
import { AUDIENCES, getAnnouncements, addAnnouncement } from '../services/announcement.js';
import { shortDate } from '../utils/format.js';
import './AdminPages.css';

const empty = { audience: AUDIENCES[0], title: '', message: '' };

export default function AdminAnnouncements() {
  const [sent, setSent] = useState(null);
  const [values, setValues] = useState(empty);
  const [note, setNote] = useState({});

  useEffect(() => {
    let cancelled = false;
    getAnnouncements().then((list) => {
      if (!cancelled) setSent(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!sent) return <LoadingIndicator />;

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
      await addAnnouncement(values);
      setSent(await getAnnouncements());
      setValues(empty);
      setNote({ done: 'Announcement sent.' });
    } catch (err) {
      setNote({ error: err.message });
    }
  };

  return (
    <div className="admin-page">
      <h1 className="admin-title">Announcements</h1>

      <div className="admin-two">
        <Card>
          <form className="admin-form" onSubmit={submit} noValidate>
            <Select id="audience" label="Send to" {...field('audience')}>
              {AUDIENCES.map((a) => <option key={a} value={a}>{a}</option>)}
            </Select>
            <Input id="title" label="Title" {...field('title')} />
            <Textarea id="message" label="Message" rows={8} {...field('message')} />
            {note.error && <p className="admin-error" role="alert">{note.error}</p>}
            {note.done && <p className="admin-success" role="status">{note.done}</p>}
            <Button type="submit" className="admin-btn admin-btn--amber admin-btn--wide">Send announcement</Button>
          </form>
        </Card>

        <div className="admin-sent">
          <h2 className="admin-section">Sent</h2>
          {sent.map((a) => (
            <Card key={a.id}>
              <strong>{a.title}</strong>
              <span className="admin-muted">{shortDate(a.date)} · {a.audience}</span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
