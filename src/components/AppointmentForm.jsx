import { useState } from "react";

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // You can integrate API here
    alert("Appointment request submitted!");
  };

  return (
    <div className="container my-5">
      <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <h2 className="text-center text-primary mb-4">Book an Appointment</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              name="name"
              type="text"
              placeholder="Name"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              name="email"
              type="email"
              placeholder="Email (optional)"
              onChange={handleChange}
              className="form-control"
            />
            {/* No required attribute here */}
          </div>
          <div className="mb-3">
            <input
              name="phone"
              type="text"
              placeholder="Phone Number"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <input
              name="date"
              type="date"
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              name="message"
              placeholder="Any specific concern?"
              onChange={handleChange}
              className="form-control"
              rows="4"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
