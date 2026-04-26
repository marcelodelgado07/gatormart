/**
 * MeetupRequests.jsx
 * Displays incoming and outgoing meetup requests for the user.
 *
 * Author: Andres Pineda
 */
function MeetupRequests() {
  // TODO: fetch real meetup requests from backend
  const requests = [];

  return (
    <section className="meetup-requests">
      <h2>Meetup Requests</h2>
      {requests.length === 0 ? (
        <p>You have no pending meetup requests.</p>
      ) : (
        <ul>
          {requests.map((req) => (
            <li key={req.id}>{req.summary}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MeetupRequests;