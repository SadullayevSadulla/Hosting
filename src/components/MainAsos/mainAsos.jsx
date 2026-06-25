import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./mainAsos.css";



const MainAsos = () => {
  const [yearly, setYearly] = useState(false);
  const [activePlan, setActivePlan] = useState("basic");

  return (

    <section className="menuD container">

      <div className="menu_harif">

        <h2>Ready to get started with Lemon Wares?</h2>

        <p>Choose the package that suits you</p>

      </div>

      <div className="sectionD">

        <div className="billing-toggle">

          <span>Monthly</span>



          <button

            className={"billing-switch" + (yearly ? " active" : "")}

            aria-label="Toggle billing"

            onClick={() => setYearly((prev) => !prev)}

          ></button>



          <span>Yearly</span>



          <p className="discount-chip">20% discount</p>

        </div>



        <div className="pricing-tabs">
          <button
            className={`pricing-tab ${activePlan === "basic" ? "active" : ""}`}
            onClick={() => setActivePlan("basic")} >
            Basic
          </button>
          <button
            className={`pricing-tab ${activePlan === "premium" ? "active" : ""}`}
            onClick={() => setActivePlan("premium")}
          >
            Premium
          </button>
        </div>
      </div>
      <div className="pricing-cards container">
        <article className="pricing-card">
          <h3>Starter</h3>
          <p>
            with all your customers via all conversation channels in one central
            dashboard.
          </p>
          <div className="price-block">
            <span className="price">$2.80</span>
            <span className="period">Per month</span>
          </div>
          <button className="card-button">Choose this Plan</button>
          <div className="feature-list">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>

              2GB SSD</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>10GB Bandwidth</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>15 Email Accounts</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>Unlimited Database</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>4 Subdomains</p>

          </div>

        </article>



        <article className="pricing-card featured">

          <h3>Standard</h3>



          <p>

            with all your customers via all conversation channels in one central

            dashboard.

          </p>



          <div className="price-block">

            <span className="price">$4.20</span>

            <span className="period">Per month</span>

          </div>
          <button className="card-button">Choose this Plan</button>
          <ul className="feature-list">
            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">
              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>2GB SSD</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>10GB Bandwidth</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>15 Email Accounts</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />
            </svg>Unlimited Database</p>
            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">
              <path d="M0 0h24v24H0z" fill="none" />
              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />
            </svg>4 Subdomains</p>
          </ul>
        </article>
        <article className="pricing-card">

          <h3>Supreme</h3>



          <p>

            with all your customers via all conversation channels in one central

            dashboard.

          </p>



          <div className="price-block">

            <span className="price">$7.00</span>

            <span className="period">Per month</span>

          </div>



          <button className="card-button">Choose this Plan</button>



          <div className="feature-list">

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>2GB SSD</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>10GB Bandwidth</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>15 Email Accounts</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>Unlimited Database</p>

            <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

              <path d="M0 0h24v24H0z" fill="none" />

              <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

            </svg>4 Subdomains</p>


          </div>

        </article>

        {activePlan === "premium" && (

          <>

            <article className="pricing-card">

              <h3>Max</h3>



              <p>

                with all your customers via all conversation channels in one central

                dashboard.

              </p>



              <div className="price-block">

                <span className="price">$100</span>

                <span className="period">Per month</span>

              </div>



              <button className="card-button">Choose this Plan</button>



              <div className="feature-list">

                <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

                  <path d="M0 0h24v24H0z" fill="none" />

                  <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

                </svg>

                  2GB SSD</p>

                <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

                  <path d="M0 0h24v24H0z" fill="none" />

                  <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

                </svg>10GB Bandwidth</p>

                <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

                  <path d="M0 0h24v24H0z" fill="none" />

                  <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

                </svg>15 Email Accounts</p>

                <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

                  <path d="M0 0h24v24H0z" fill="none" />

                  <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

                </svg>Unlimited Database</p>

                <p><svg xmlns="http://www.w3.org/2000/svg" width="17px" height="12px" viewBox="0 0 24 24">

                  <path d="M0 0h24v24H0z" fill="none" />

                  <path fill="currentColor" d="m9.55 18l-5.7-5.7l1.425-1.425L9.55 15.15l9.175-9.175L20.15 7.4z" />

                </svg>4 Subdomains</p>
              </div>

            </article>

          </>

        )}

      </div>

    </section>

  );

};



export default MainAsos;

