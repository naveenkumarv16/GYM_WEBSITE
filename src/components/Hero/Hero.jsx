import "./Hero.scss";

function Hero() {
  return (
    <section className="hero d-flex align-items-center">
      <div className="container text-center text-white">
        <h1>BUILD YOUR DREAM BODY</h1>
        <p>Transform your body with the best trainers</p>
        <button className="btn btn-danger mt-3 px-4">
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Hero;