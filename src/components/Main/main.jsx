import MainAsos from "../MainAsos/mainAsos";
import "./main.css";

const Main = () => {
  return (
    <main>
      <div className="wrap container">
        <div className="uk">
          <div className="main_box">
            <h1>True Cloud Web Hosting</h1>
            <p>
              True Cloud Web Hosting All of the hosting packages we offer are
              deployed instantly on our SSD powered cloud. We don’t use dedicated
              servers that operate on single pieces of hardware. Our entire
              infrastructure is built to be reliable, secure, and scalable.
            </p>
          </div>
          <div className="main_box1">
            <img src="./public/cPanel_orange_RGB 1.png" alt="img" />
            <img src="./public/sara.png" alt="img" />
            <img src="./public/litespeed-logo 1.png" alt="img" />
            <img src="./public/Rectangle 11.png" alt="img" />
            <img src="./public/Rectangle 12.png" alt="img" />
            <img src="./public/Rectangle 13.png" alt="img" />
          </div>
        </div>
        <div className="main_cards">
          <div className="main_card">
            <img src="./public/icn1 1.png" alt="img" />
            <h1>99.9% Uptime</h1>
            <p>
              We Keep Your Web build Online 24x7x365. Downtime not only costs
              you lost visitors but also damages your reputation and search
              engine rankings.
            </p>
          </div>
          <div className="main_card">
            <img src="./public/Frame 1.png" alt="img" />
            <h1>Blazing Fast Web Hosting</h1>
            <p>
              We Keep Your Web build Online 24x7x365. Downtime not only costs
              you lost visitors but also damages your reputation and search
              engine rankings.
            </p>
          </div>
          <div className="main_card">
            <img src="./public/icn4 1.png" alt="img" />
            <h1>Free SSL Certificates</h1>
            <p>
              We Keep Your Web build Online 24x7x365. Downtime not only costs
              you lost visitors but also damages your reputation and search
              engine rankings.
            </p>
          </div>
          <div className="main_card">
            <img src="./public/Frame 2.png" alt="img" />
            <h1>24x7 Friendly Support</h1>
            <p>
              We Keep Your Web build Online 24x7x365. Downtime not only costs
              you lost visitors but also damages your reputation and search
              engine rankings.
            </p>
          </div>
        </div>
      </div>
      <MainAsos />
    </main>
  );
};

export default Main;
