import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="bg-white">
{/* Hero Section */}
<div className="container-fluid p-0">
  <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
    {/* Indicators/dots */}
    <div className="carousel-indicators">
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
      <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
    </div>

    {/* Slides */}
    <div className="carousel-inner">
      
      {/* Slide 1 */}
      <div className="carousel-item active position-relative">
        <img
          src="https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/webp/banner_1.webp"
          className="d-block w-100"
          style={{ height: "90vh", objectFit: "cover" }}
          alt="First slide"
        />
        <div className="carousel-caption d-flex flex-column justify-content-center align-items-start h-100 ps-5 text-start">
          <h1 className="display-4 fw-bold mb-3">Patient Friendly Approach</h1>
          <p className="lead">
            We don't just treat the teeth,<br />
            we offer our Patient – Hope,<br />
            Self Confidence and Happiness.
          </p>
        </div>
      </div>
{/* Slide 2 */}
<div className="carousel-item position-relative">
  <img
    src="https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/webp/banner_2.webp"
    className="d-block w-100"
    style={{ height: "90vh", objectFit: "cover" }}
    alt="Second slide"
  />
  <div className="carousel-caption position-absolute top-0 start-0 p-5 text-start">
    <h1 className="display-4 fw-bold mb-3">Dedicated Team</h1>
    <p className="lead">
      Providing the best care with the<br />
      latest equipment and innovations.
    </p>
  </div>
</div>

{/* Slide 3 */}
<div className="carousel-item position-relative">
  <img
    src="https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/webp/banner_4.webp"
    className="d-block w-100"
    style={{ height: "90vh", objectFit: "cover" }}
    alt="Third slide"
  />
  <div className="carousel-caption position-absolute top-0 start-0 p-5 text-start">
    <h1 className="display-4 fw-bold mb-3">Creating Happy Smiles</h1>
    <p className="lead">
      Personalized treatments to<br />
      brighten your smile and confidence.
    </p>
  </div>
</div>



    </div>

    {/* Controls */}
    <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Previous</span>
    </button>
    <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
      <span className="carousel-control-next-icon" aria-hidden="true"></span>
      <span className="visually-hidden">Next</span>
    </button>
  </div>
</div>




      {/* Partners Section */}
      <div className="container text-center py-5">
        <h2 className="text-primary fw-bold mb-5">Our Partners</h2>
        <div className="row justify-content-center g-5">
          <div className="col-6 col-md-4">
            <img 
              src="https://images.unsplash.com/photo-1717497932377-7758b8d5b45e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvc21hdGljJTIwaG9zcGl0YWwlMjBhcG9sbG98ZW58MHx8MHx8fDA%3D" 
              alt="Cosmetic Partner" 
              className="img-fluid mb-3"
            />
            <p className="text-muted">Cosmetic Surgical Partner</p>
          </div>
          <div className="col-6 col-md-4">
            <img 
              src="https://images.unsplash.com/photo-1739185069005-8cb46fef2702?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG9zcGl0YWwlMjBlZHVjYXRpb258ZW58MHx8MHx8fDA%3D" 
              alt="Educational Partner" 
              className="img-fluid mb-3"
            />
            <p className="text-muted">Educational Partner</p>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="container text-center py-5">
        <h2 className="text-primary fw-bold mb-3">Welcome to DentalCare+</h2>
        <p className="text-muted mb-5">
          DentalCare+ aims to deliver excellence in dental care. We offer customized treatments to bring out the best smiles.
          Our team ensures top-quality services with advanced technology and a compassionate approach.
        </p>
        <img 
          src="https://media.istockphoto.com/id/892701422/photo/heart-shape-with-doctor.jpg?s=612x612&w=0&k=20&c=dlcwRDbVlqdqaKpHmoFRE2FUUyFvEDsPtHGFtLja3W8=" 
          alt="Welcome" 
          className="img-fluid rounded shadow mx-auto d-block"
        />
      </div>

      {/* Expertise Section */}
      <div className="container py-5">
        <h2 className="text-primary fw-bold text-center mb-5">Our Expertise</h2>
        <div className="row g-4">
          {[
            { title: "Smile Studio", desc: "Design your perfect smile with customized treatments." },
            { title: "Dental Implants", desc: "Restore missing teeth with advanced implant solutions." },
            { title: "Micro Dentistry", desc: "Minimally invasive treatments with the latest technology." },
            { title: "TMJ Problems & Full Mouth Rehabilitation", desc: "Specialized care for complex dental issues." },
            { title: "Aligning Teeth", desc: "Advanced orthodontic care for a straighter smile." },
            { title: "Digital Dentistry", desc: "High precision digital scans and treatments." }
          ].map((service, idx) => (
            <div className="col-md-4" key={idx}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">{service.title}</h5>
                  <p className="card-text text-muted">{service.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Section */}
      <div className="container-fluid bg-light py-5 text-center">
        <h2 className="text-primary fw-bold mb-3">20+ Years of Enlightening Lives</h2>
        <p className="text-muted mb-5">Spreading Happy Smiles</p>
        <div className="row justify-content-center g-3">
          <div className="col-6 col-md-2">
            <img src="https://media.istockphoto.com/id/1539334602/photo/five-dentists-with-special-tools-in-their-hands.jpg?s=612x612&w=0&k=20&c=8_aR0aATvvQsK75P0iAjRGW26SNJ7es9MJ0sAsVD4iw=" alt="Gallery1" className="img-fluid rounded" />
          </div>
          <div className="col-6 col-md-2">
            <img src="https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Gallery2" className="img-fluid rounded" />
          </div>
          <div className="col-6 col-md-2">
            <img src="https://images.pexels.com/photos/6502544/pexels-photo-6502544.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Gallery3" className="img-fluid rounded" />
          </div>
        </div>
        <div className="mt-4">
          <Link to="/gallery">
            <button className="btn btn-primary px-5 py-2">View Full Gallery</button>
          </Link>
        </div>
      </div>

 {/* Testimonials */}
<div className="container py-5">
  <h2 className="text-dark fw-bold text-center mb-4">What Our Patients Say</h2>
  <div className="row justify-content-center">
    <div className="col-md-8">
      <div className="card shadow-lg bg-light">
        <div className="card-body">
          <blockquote className="blockquote mb-0">
            <p className="fst-italic text-secondary">
              "The best dental experience I ever had. Professional care, friendly team, and excellent results!"
            </p>
            <footer className="blockquote-footer text-info">
              Mrs. Manju Mundlit
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  </div>
</div>



     
    </div>
  );
};

export default HomePage;
