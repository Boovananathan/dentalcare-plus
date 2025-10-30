const ContactPage = () => {
    return (
      <div className="container my-5">
        <h1 className="text-center text-primary mb-4 display-4">Contact Us</h1>
        <p className="text-center text-muted mb-5">
          We'd love to hear from you! Whether you have a question about treatments, scheduling, or anything else, our team is ready to help.
        </p>
  
        <div className="mb-4 text-muted">
          <p><strong>Phone:</strong> +123-456-7890</p>
          <p><strong>Email:</strong> dentalcare@example.com</p>
          <p><strong>Address:</strong> 123 Smile Street, Dental City</p>
        </div>
  
        <div className="mt-4">
          <iframe
            // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434508533!2d144.95373531531863!3d-37.81720997975171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5770c8a142b6d87!2sDental%20Care!5e0!3m2!1sen!2sau!4v1603257604038!5m2!1sen!2sau"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.3666345726783!2d80.13709327484102!3d12.948375387364864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525fac595c29ff%3A0xb76082ae18b51418!2sMadras%20Institute%20of%20Technology%2C%20Anna%20University!5e0!3m2!1sen!2sin!4v1745818673490!5m2!1sen!2sin"
            width="100%"
            height="400"
            frameBorder="0"
            allowFullScreen=""
            aria-hidden="false"
            tabIndex="0"
            className="rounded shadow-sm"
            title="Clinic Location"
          ></iframe>
        </div>
      </div>
    );
  };
  
  export default ContactPage;
  