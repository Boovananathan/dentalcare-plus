const Footer = () => {
    return (
      <footer className="bg-gray-800 text-white pt-8 pb-4 mt-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h2 className="text-xl font-bold mb-2">Contact Info</h2>
            <p>Phone: +123-456-7890</p>
            <p>Email: dentalcare@example.com</p>
            <p>Location: 123 Smile Street, Dental City</p>
          </div>
        </div>
        <div className="text-center mt-8 border-t pt-4 text-gray-400">
          &copy; {new Date().getFullYear()} DentalCare+. All rights reserved.
        </div>
      </footer>
    );
  };
  
  export default Footer;
  