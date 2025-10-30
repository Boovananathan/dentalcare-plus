const AboutPage = () => {
    return (
      <div className="container my-5">
        {/* Title Section */}
        <h1 className="text-center text-primary fw-bold mb-4">About Us</h1>
        
        {/* About Section */}
        <div className="row">
          <div className="col-md-6">
            <p className="text-lg text-muted">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
              Sed laboriosam aperiam laudantium minus veritatis deserunt modi, iste nobis consequatur natus tenetur aspernatur voluptatibus sapiente vel blanditiis tempore a, eos perferendis!
            </p>
            <p className="mt-4 text-lg text-muted">
              Our clinic is equipped with state-of-the-art technology and follows the highest standards 
              of hygiene and care.
            </p>
            <p className="mt-4 text-lg text-muted">
            Your problems are best understood and Diagnosed correctly. The treatment is completely discussed among the specialist’s and the best possible option considering the the overall health of the patient is selected for the best benefit of the patient. Its well communicated to the patient before the final decision is made. Also, explained at every step of the procedure and executed with absolute professionalism.
            </p>
          </div>
          <div className="col-md-6">
            {/* Optional image can go here */}
            <img
              src="https://plus.unsplash.com/premium_photo-1661663078197-13ef87b6f5ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29zbWF0aWMlMjBob3NwaXRhbCUyMGFwb2xsbyUyMHN0dWRlbnR8ZW58MHx8MHx8fDA%3D"
              alt="Dental Care"
              className="img-fluid rounded shadow-sm"
            />
          </div>
        </div>
  
        {/* Vignesh Dental Hospital Section */}
        <div className="mt-5">
          <h2 className="text-primary fw-bold mb-4">Dentalcare+</h2>
          <p className="text-lg text-muted">
            WE CARE FOR YOU & YOUR SATISFACTION IS OUR HAPPINESS.
          </p>
          <p className="text-lg text-muted">
            Dentalcare+ was founded in the year 2001 by two Visionaries, Dr. P. Suresh Kumar and Dr. B. Mohan, with the mission of providing Quality Dental Care to all. Ethical practice and working with utmost care for the patient’s health and happiness have been the secret to our success. 
            Started with humble beginnings with two Dental Operatories, today the hospital is fully equipped with the latest technology and seven separate operatories.
          </p>
          <p className="text-lg text-muted">
            There are multiple specialists in the hospital who offer world-class treatment with personal care. This adds life to the hospital's functioning and continuing success. All the specialists are well-qualified and constantly upgrade themselves with the latest treatment protocols. The hospital continuously upgrades its equipment and technology to ensure patients never miss out on anything. The supporting staff is also well-trained and courteous to give patients an “at-home” feeling.
          </p>
        </div>
  
        {/* Why Choose Us Section */}
        <div className="mt-5">
          <h2 className="text-primary fw-bold mb-4">Why Choose Us</h2>
          <p className="text-lg text-muted">
            **Dental Care for the Whole Family**
          </p>
          <p className="text-lg text-muted">
            Your problems are best understood and diagnosed correctly. The treatment is completely discussed among the specialists, and the best possible option considering the overall health of the patient is selected for their benefit. Everything is well-communicated to the patient before the final decision is made, and we explain every step of the procedure. We execute all treatments with absolute professionalism.
          </p>
        </div>
      </div>
    );
  };
  
  export default AboutPage;
  