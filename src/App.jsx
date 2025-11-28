import { useState } from "react";
import "./App.css";

function App() {
  const events = [
    { id: 1, title: "Tech Conference 2025", date: "12 Dec", description: "A conference about emerging technologies." },
    { id: 2, title: "Music Festival", date: "18 Dec", description: "A festival featuring multiple music artists." },
    { id: 3, title: "Art Expo", date: "22 Dec", description: "Exhibition of modern and classical artworks." }
  ];

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const openModal = (event) => {
    setSelectedEvent(event);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  return (
    <div className="container">
      <h1>Upcoming Events</h1>

      <div className="events-grid">
        {events.map((event) => (
          <div
            key={event.id}
            className="event-card"
            onClick={() => openModal(event)}
          >
            <h3>{event.title}</h3>
            <p>{event.date}</p>
          </div>
        ))}
      </div>

      {/* Modal Component */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>{selectedEvent.title}</h2>
            <p><strong>Date:</strong> {selectedEvent.date}</p>
            <p>{selectedEvent.description}</p>

            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;