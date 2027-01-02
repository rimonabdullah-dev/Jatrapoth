import { useState, useEffect } from 'react';
import Card from '../components/common/Card/Card.jsx';
import { getAnnouncements } from '../services/announcement.js';
import './PassengerNews.css';

const formatDate = (date) =>
  new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

export default function PassengerNews() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getAnnouncements('Passengers').then((list) => {
      if (!cancelled) setItems(list);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="news-page">
      <h1 className="news-title">Announcements</h1>
      {items?.length === 0 && <p>No announcements yet.</p>}
      {items?.map((item, i) => (
        <Card key={item.id}>
          <p className="news-date">{formatDate(item.date)}{i === 0 && ' · New'}</p>
          <h2 className="news-heading">{item.title}</h2>
          <p className="news-message">{item.message}</p>
        </Card>
      ))}
    </div>
  );
}
