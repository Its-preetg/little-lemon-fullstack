import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = ['https://little-lemon-fullstack', 'onrender', 'com/api'].join('.')

function App() {
  const [menu, setMenu] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    guests: 2,
    booking_date: '',
    booking_slot: '18:00',
  });
  const [statusMessage, setStatusMessage] = useState({ text: '', isError: false });

  useEffect(() => {
    fetchMenu();
    fetchBookings();
  }, []);

  const fetchMenu = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/menu/`);
      const data = await response.json();
      setMenu(data);
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/`);
      const data = await response.json();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ text: '', isError: false });

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage({
          text: 'Reservation confirmed! We look forward to seeing you.',
          isError: false,
        });
        setFormData({ name: '', guests: 2, booking_date: '', booking_slot: '18:00' });
        fetchBookings();
      } else {
        setStatusMessage({
          text: 'That date and time slot is already booked. Please select another time.',
          isError: true,
        });
      }
    } catch (error) {
      setStatusMessage({
        text: 'Server error. Make sure Django is running on port 8000.',
        isError: true,
      });
    }
  };

  const categories = ['All', ...new Set(menu.map((item) => item.category))];
  const filteredMenu =
    selectedCategory === 'All'
      ? menu
      : menu.filter((item) => item.category === selectedCategory);

  return (
    <div className="app-wrapper">
      <header className="hero">
        <h1>Little Lemon</h1>
        <p>Authentic Mediterranean Cuisine • Chicago</p>
      </header>

      <main className="container">
        <section className="card-section">
          <h2>Reserve a Table</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <label>
              Full Name
              <input
                type="text"
                placeholder="Jane Doe"
                value={formData.name}
                required
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </label>

            <div className="form-row">
              <label>
                Guests
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={formData.guests}
                  required
                  onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                />
              </label>

              <label>
                Date
                <input
                  type="date"
                  value={formData.booking_date}
                  required
                  onChange={(e) => setFormData({ ...formData, booking_date: e.target.value })}
                />
              </label>

              <label>
                Time Slot
                <select
                  value={formData.booking_slot}
                  onChange={(e) => setFormData({ ...formData, booking_slot: e.target.value })}
                >
                  <option value="17:00">5:00 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="20:00">8:00 PM</option>
                  <option value="21:00">9:00 PM</option>
                </select>
              </label>
            </div>

            <button type="submit" className="primary-btn">
              Confirm Reservation
            </button>
          </form>

          {statusMessage.text && (
            <p className={statusMessage.isError ? 'msg-error' : 'msg-success'}>
              {statusMessage.text}
            </p>
          )}
        </section>

        <section className="card-section">
          <div className="menu-header">
            <h2>Our Menu</h2>
            <div className="filter-group">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={selectedCategory === cat ? 'filter-btn active' : 'filter-btn'}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredMenu.length === 0 ? (
            <p className="empty-state">No menu items yet. Add dishes in the Django Admin panel.</p>
          ) : (
            <div className="menu-grid">
              {filteredMenu.map((item) => (
                <div key={item.id} className="menu-card">
                  {item.image_url && (
                    <img src={item.image_url} alt={item.title} className="menu-img" />
                  )}
                  <div className="menu-card-top">
                    <h3>{item.title}</h3>
                    <span className="price">${item.price}</span>
                  </div>
                  <span className="badge">{item.category}</span>
                  {item.description && <p className="desc">{item.description}</p>}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card-section">
          <h2>Upcoming Reservations ({bookings.length})</h2>
          {bookings.length === 0 ? (
            <p className="empty-state">No reservations booked yet.</p>
          ) : (
            <ul className="booking-list">
              {bookings.map((b) => (
                <li key={b.id}>
                  <strong>{b.name}</strong> — {b.guests} guests on {b.booking_date} at {b.booking_slot}
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
