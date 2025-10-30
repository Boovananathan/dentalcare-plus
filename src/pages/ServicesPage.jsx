const ServicesPage = () => {
    return (
      <div className="container my-5">
        <h1 className="text-center text-primary mb-5 display-5">Our Services</h1>
        <div className="row g-4">
          {[
            { title: "General Dentistry", desc: "Routine check-ups, fillings, and cleanings." },
            { title: "Cosmetic Dentistry", desc: "Teeth whitening, veneers, and smile makeovers." },
            { title: "Orthodontics", desc: "Braces and aligners for kids and adults." },
            { title: "Oral Surgery", desc: "Wisdom teeth removal and other surgeries." },
            { title: "Pediatric Dentistry", desc: "Specialized dental care for children." },
            { title: "Emergency Care", desc: "Immediate help for dental emergencies." }
          ].map((service, idx) => (
            <div key={idx} className="col-md-4">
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
    );
  };
  
  export default ServicesPage;
  