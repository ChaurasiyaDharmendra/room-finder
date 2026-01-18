export default function Hero() {
  return (
    <div className="hero">
      <h1>Find Your Perfect Room</h1>
      <p>Search, Add and Manage Rooms Easily</p>

      <div className="hero-actions">
        <a href="/search" className="hero-btn">Search Rooms</a>
        <a href="/add-room" className="hero-btn">Add Room</a>
        <a href="/my-rooms" className="hero-btn">My Rooms</a>
      </div>
    </div>
  );
}
