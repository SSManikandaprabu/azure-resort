import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Home, Users } from 'lucide-react';
import { VILLAS } from '../data/resortData';
import './Reservation.css';

const VILLA_RATES = {
  'Overwater Villa': 3400,
  'Beachfront Residence': 4200,
  'Private Infinity Pool Villa': 5800,
  'Presidential Ocean Residence': 14500,
};

function getDefaultDates() {
  const today = new Date();
  const arrival = new Date(today);
  arrival.setDate(today.getDate() + 14);
  const departure = new Date(arrival);
  departure.setDate(arrival.getDate() + 4);
  return {
    todayStr: today.toISOString().split('T')[0],
    arrivalStr: arrival.toISOString().split('T')[0],
    departureStr: departure.toISOString().split('T')[0],
  };
}

export default function Reservation({ preselectedVilla }) {
  const { todayStr, arrivalStr, departureStr } = getDefaultDates();

  const [arrival, setArrival] = useState(arrivalStr);
  const [departure, setDeparture] = useState(departureStr);
  const [guests, setGuests] = useState('2 Guests');
  const [villa, setVilla] = useState(VILLAS[0].name);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    if (preselectedVilla) {
      setVilla(preselectedVilla);
      setConfirmation(null);
      setRequestSent(false);
    }
  }, [preselectedVilla]);

  const handleCheckAvailability = (e) => {
    e.preventDefault();
    setError('');
    setRequestSent(false);

    if (!arrival || !departure) {
      setError('Please select both arrival and departure dates.');
      setConfirmation(null);
      return;
    }

    const start = new Date(arrival);
    const end = new Date(departure);
    const minDate = new Date(todayStr);

    if (start < minDate) {
      setError('Arrival date cannot be in the past.');
      setConfirmation(null);
      return;
    }

    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) {
      setError('Departure date must be at least one night after arrival.');
      setConfirmation(null);
      return;
    }

    const nightly = VILLA_RATES[villa] || 3400;
    const total = nightly * diffDays;

    setConfirmation({
      villa,
      guests,
      arrival,
      departure,
      nights: diffDays,
      total,
    });
  };

  return (
    <section id="reserve" className="reservation-section">
      <div className="container">
        <div className="reservation-header">
          <div className="eyebrow">09 · Reservations</div>
          <h2 className="display-title reservation-title">
            Your Private
            <br />
            Escape Awaits.
          </h2>
          <p className="reservation-sub">
            Private seaplane transfers from Malé International Airport, dedicated island host
            service, and bespoke daily wellness rituals are included with every sanctuary stay.
          </p>
        </div>

        <form className="booking-panel" onSubmit={handleCheckAvailability} noValidate>
          <div className="booking-grid">
            <label className="booking-field">
              <span className="booking-label">
                <Calendar size={13} />
                Arrival Date
              </span>
              <input
                type="date"
                className="booking-input"
                value={arrival}
                min={todayStr}
                onChange={(e) => setArrival(e.target.value)}
                required
              />
            </label>

            <label className="booking-field">
              <span className="booking-label">
                <Calendar size={13} />
                Departure Date
              </span>
              <input
                type="date"
                className="booking-input"
                value={departure}
                min={arrival || todayStr}
                onChange={(e) => setDeparture(e.target.value)}
                required
              />
            </label>

            <label className="booking-field">
              <span className="booking-label">
                <Users size={13} />
                Guests
              </span>
              <select
                className="booking-select"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests">2 Guests</option>
                <option value="4 Guests">4 Guests</option>
                <option value="6 Guests">6 Guests</option>
                <option value="8 Guests">8 Guests (Estate)</option>
              </select>
            </label>

            <label className="booking-field">
              <span className="booking-label">
                <Home size={13} />
                Sanctuary Villa
              </span>
              <select
                className="booking-select"
                value={villa}
                onChange={(e) => setVilla(e.target.value)}
              >
                {VILLAS.map((v) => (
                  <option key={v.id} value={v.name}>
                    {v.name} ({v.rate})
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className="btn-luxury btn-luxury-solid booking-submit">
              Check Availability
            </button>
          </div>

          {error && (
            <div className="booking-error" role="alert">
              {error}
            </div>
          )}

          {confirmation && (
            <div className="booking-result">
              <div className="booking-result-info">
                <h3>
                  <CheckCircle2
                    size={20}
                    style={{
                      display: 'inline',
                      marginRight: '0.6rem',
                      color: 'var(--champagne-gold)',
                      verticalAlign: 'middle',
                    }}
                  />
                  {confirmation.villa} Available
                </h3>
                <p>
                  {confirmation.nights} {confirmation.nights === 1 ? 'Night' : 'Nights'} ·{' '}
                  {confirmation.arrival} to {confirmation.departure} · {confirmation.guests}
                </p>
              </div>

              <div className="booking-result-meta">
                <div>
                  <div className="booking-total-label">Estimated Sanctuary Stay</div>
                  <div className="booking-total-price">
                    ${confirmation.total.toLocaleString()}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-luxury btn-luxury-solid"
                  onClick={() => setRequestSent(true)}
                >
                  {requestSent ? 'Concierge Request Received' : 'Request Private Hold'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
