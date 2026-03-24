function Footer() {
  return (
    <>
      <footer className="container-fluid  footer">
        <div>
          <h3>DECORA</h3>
          <p>Timeless décor for a modern home.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <div>
          <h4>Join our mailing list</h4>
          <input type="email" placeholder="Email address" />
          <button>Subscribe</button>
        </div>
      </footer>
    </>
  );
}

export default Footer;
