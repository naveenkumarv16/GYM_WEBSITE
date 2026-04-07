import "./About.scss";
import aboutImg from "../../assets/images/about.jpg";

function About() {
  return (
    <section className="about section">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Image */}
          <div className="col-md-6">
            <img src={aboutImg} alt="About Gym" className="img-fluid rounded" />
          </div>

          {/* Right Content */}
          <div className="col-md-6 text-white mt-4 mt-md-0">
            <h2>About Our Gym</h2>
            <p>
              We provide the best training programs to help you achieve your dream body.
              Our expert trainers guide you through every step.
            </p>

            <ul>
              <li>✔ Modern Equipment</li>
              <li>✔ Professional Trainers</li>
              <li>✔ Flexible Timings</li>
              <li>✔ Affordable Pricing</li>
            </ul>

            <button className="btn btn-danger mt-3">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;