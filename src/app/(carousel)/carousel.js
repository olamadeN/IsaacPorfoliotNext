import React, { useState } from "react";
import Image from 'next/image'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import styles from "./carousel.module.css";
import Link from "next/link";

const Carousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "50px",
    autoplay: true,
    autoplaySpeed: 3000,
    swipe: true,
    swipeToSlide: true,
  };

  // State to track which slide is hovered
  const [hoveredSlide, setHoveredSlide] = useState(null);

  const slides = [
    { id: 1, image: "/images/ctest.png", title: "NesterVerify Website Redesign", description: "Nester Verify is an online web application for address and guarantor verification, an easy-to-use solution with a turnaround time of 24hrs." },
    { id: 2, image: "/images/inventory.png", title: "Inventory Management System", description: "A powerful tool to track, manage, and optimize inventory for businesses." },
    { id: 3, image: "/images/nominal.png", title: "Nominal Financial Dashboard", description: "A modern dashboard for financial data visualization and insights." },
    { id: 4, image: "/images/portal.png", title: "Online Service Portal", description: "A digital solution to streamline customer interactions and service requests." },
    { id: 5, image: "/images/realestate.jpg", title: "Real Estate Platform", description: "A property listing website for realtors and homebuyers." },
    { id: 6, image: "/images/tiwaride.png", title: "TiwaRide App", description: "A ride-hailing service with real-time tracking and seamless payments." },
    { id: 7, image: "/images/verify.png", title: "Verification System", description: "A secure ID and background verification service." },
    { id: 8, image: "/images/vimepay.png", title: "VimePay Payment Gateway", description: "An online payment system for secure transactions." },
  ];

  return (
    <div className={styles.carouselContainer}>
      <Slider {...settings}>
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={styles.slide}
            onMouseEnter={() => setHoveredSlide(slide.id)}
            onMouseLeave={() => setHoveredSlide(null)}
          >
            <Image src={slide.image} alt={slide.title} width={500} height={500}/>
            {/* Overlay inside each slide */}
            <div
              className={styles.workOverlay}
              style={{ opacity: hoveredSlide === slide.id ? 1 : 0, pointerEvents: hoveredSlide === slide.id ? "auto" : "none" }}
            >
              <div className={`${styles.overlayTxt} ${styles.container}`}>
                <Link href="https://example.com" target="_blank" rel="noopener noreferrer">
                  <div>
                    <p className={styles.title}>{slide.title}</p>
                    <p>{slide.description}</p>
                  </div>
                </ Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Carousel;
