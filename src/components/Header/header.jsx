import "./header.css";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import BurgerDriver from "../Burger/burgerDeiver";

const Header = () => {
  const [activeTab, setActiveTab] = useState("Hosting");
  const [menuDrawer, setMenuDrawer] = useState(false);

  const data = {
    Hosting: {
      title: "Premium Web Hosting for Your Website",
      desc: "Blazing fast web hosting for individuals and businesses of all sizes backed by 24x7x365 Support.",
      image: "/Rectangle 22.png",
    },

    Domain: {
      title: "Find The Perfect Domain For",
      desc: "Register your domain name and create a powerful online presence.",
      image: "/68a58aef258c1.jpg",
    },

    SEO: {
      title: "SEO Services To Grow Your Traffic",
      desc: "Improve your website ranking and reach more customers with SEO.",
      image: "/Moscow,_VDNKh,_Main_Alley_(31177482511).jpg",
    },

    Email: {
      title: "Professional Email Hosting Solutions",
      desc: "Create business email accounts with reliability and security.",
      image: "/maxresdefault.jpg",
    },
  };

  const tabs = ["Hosting", "Domain", "SEO", "Email"];

  return (
    <div className="wrap container">
      <header className="header">
        <div className="header_img">
          <img src="/Rectangle 3.png" alt="logo" />
          <p className="header_text">Our Services</p>
        </div>

        <div className="header_menu">
          <nav>
            <a href="#">About</a>
            <a href="#">Blog & News</a>
            <a href="#">Contact</a>
          </nav>
        </div>

        <div
          className="burger"
          onClick={() => setMenuDrawer(true)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className="header_tel">
          <div className="tell_p">
            <p>Account</p>
          </div>

          <div className="hur"></div>

          <div className="header_tel_num">
            <p>+2349067322844</p>
          </div>
        </div>
      </header>

      <section>
        <div className="section_box">
          <div className="section_box1">
            <div className="section_box1_p">
              <Swiper slidesPerView="auto" spaceBetween={40}>
                {tabs.map((tab) => (
                  <SwiperSlide
                    key={tab}
                    className={`bir ${
                      activeTab === tab ? "active-slide" : ""
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="section_box1_h1">
              <h1>{data[activeTab].title}</h1>
            </div>

            <div className="section_box1_p2">
              <p>{data[activeTab].desc}</p>
            </div>

            <div className="section_box11_btn">
              <button>Create an Account</button>
              <button>Choose your plan</button>
            </div>
          </div>

          <div className="section_box2">
            <div className="h">
              <img
                src="/Elements (1).png"
                alt=""
                className="section_box2_img1"
              />

              <img
                src="/Elements (2).png"
                alt=""
                className="section_box2_img2"
              />

              <img
                src="/Elements.png"
                alt=""
                className="section_box2_img3"
              />
            </div>

            <img
              key={activeTab}
              src={data[activeTab].image}
              alt={activeTab}
              className="section_box2_img"
            />
          </div>
        </div>
      </section>

      <BurgerDriver
        open={menuDrawer}
        close={() => setMenuDrawer(false)}
      />
    </div>
  );
};

export default Header;
