import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer_container">
        <div className="footer_bosh">
          <img
            src="/Lemon Wares white Logo 1500px wide 1.png"
            alt="Lemon Wares Logo"
          />

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam,
            purus sit amet luctus venenatis, lectus magna fringilla urna,
            porttitor rhoncus dolor purus non enim praesent elem.
          </p>
        </div>

        <div className="footer_links">
          <div className="footer_m">
            <h1>Service</h1>
            <nav className="footer_nav">
              <a href="#">Domain</a>
              <a href="#">Shared Hosting</a>
              <a href="#">Cloud Hosting</a>
              <a href="#">Private Hosting</a>
            </nav>
          </div>

          <div className="footer_m">
            <h1>Hosting</h1>
            <nav className="footer_nav">
              <a href="#">Cheap Hosting</a>
              <a href="#">Hosting Wordpress</a>
              <a href="#">Email Hosting</a>
              <a href="#">Hosting Unlimited</a>
            </nav>
          </div>

          <div className="footer_m">
            <h1>Company</h1>
            <nav className="footer_nav">
              <a href="#">About</a>
              <a href="#">Career</a>
              <a href="#">Contact Us</a>
            </nav>
          </div>

          <div className="footer_m">
            <h1>Help</h1>
            <nav className="footer_nav">
              <a href="#">FAQ</a>
              <a href="#">Contact Us</a>
            </nav>
          </div>
        </div>
      </div>

      <div className="footer_bottom">
        <p>
          Built by Jeremiah with in Lagos. Copyright 2021
        </p>
      </div>
    </footer>
  );
};

export default Footer;