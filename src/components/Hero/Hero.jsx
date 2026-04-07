import "./Hero.scss";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {

  useEffect(() => {
    AOS.init({
      duration: 1000, // animation speed
      once: true      // run only once
    });
  }, []);

  return (
    <section className="hero d-flex align-items-center">
      <div className="container text-center text-white">
        
        <h1 data-aos="fade-down">
          BUILD YOUR DREAM BODY
        </h1>

        <p data-aos="fade-up">
          Transform your body with the best trainers
        </p>

        <button className="btn btn-danger mt-3 px-4" data-aos="zoom-in">
          Get Started
        </button>

      </div>
    </section>
  );
}

export default Hero;