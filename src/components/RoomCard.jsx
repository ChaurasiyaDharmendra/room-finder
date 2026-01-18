export default function RoomCard({ room }) {
  return (
    <div className="room-card">
      <h3>{room.title}</h3>
      <p><b>Location:</b> {room.location}</p>
      <p><b>Price:</b> ₹{room.price}</p>
      <p>{room.description}</p>
    </div>
  );
}
