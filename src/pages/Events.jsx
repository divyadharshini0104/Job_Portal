import React, { useEffect, useState } from 'react';
import { fetchEvents } from '../api/fetchEvents';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await fetchEvents();
        setEvents(data);
      } catch (err) {
        setError('Failed to load events');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="events-container">
      <h2>Upcoming Tech Events & Workshops</h2>
      <div className="events-grid">
        {events.length > 0 ? (
          events.map(event => (
            <div key={event.id} className="event-card">
              {event.images && event.images.length > 0 && (
                <img 
                  src={event.images[0].url} 
                  alt={event.name} 
                  className="event-image"
                />
              )}
              <h3>{event.name}</h3>
              
              {event.dates?.start && (
                <p className="event-date">
                  {event.dates.start.localDate && new Date(event.dates.start.localDate).toLocaleString('en-US', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
                  {event.dates.start.localTime && ` at ${event.dates.start.localTime}`}
                </p>
              )}
              
              {event._embedded?.venues && event._embedded.venues.length > 0 && (
                <p className="event-location">
                  {event._embedded.venues[0].name}
                  {event._embedded.venues[0].city?.name && `, ${event._embedded.venues[0].city.name}`}
                  {event._embedded.venues[0].country?.name && `, ${event._embedded.venues[0].country.name}`}
                </p>
              )}
              
              {event.priceRanges && event.priceRanges.length > 0 && (
                <p className="event-price">
                  {event.priceRanges[0].currency} {event.priceRanges[0].min} - {event.priceRanges[0].max}
                </p>
              )}
              
              {event.classifications && event.classifications.length > 0 && (
                <p className="event-category">
                  {event.classifications[0].segment?.name}
                  {event.classifications[0].genre?.name && ` • ${event.classifications[0].genre.name}`}
                </p>
              )}
              
              <a 
                href={event.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn"
              >
                View Event
              </a>
            </div>
          ))
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </div>
  );
};

export default Events;
//   return (
//     <div className="events-container">
//       <h2>Upcoming Tech Events & Workshops</h2>
//       <div className="events-grid">
//         {events.map((event, index) => (
//           <div key={index} className="event-card">
//             <img src={event.logo} alt={event.name} />
//             <h3>{event.name}</h3>
//             <p>{new Date(event.start).toLocaleString()} - {new Date(event.end).toLocaleString()}</p>
//             <p>{event.venue}</p>
//             <a href={event.url} target="_blank" rel="noopener noreferrer">
//               View on Eventbrite
//             </a>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
// export default Events;