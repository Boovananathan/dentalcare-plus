const GalleryPage = () => {
    const images = [
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/brforeafter/07_thumb.png",
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/brforeafter/03_thumb.png",
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/brforeafter/22_thumb.png",
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/changes/Correction_3_Thumb.png",
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/brforeafter/23_thumb.png",
      "https://www.vigneshdentalhospital.com/wp-content/themes/vigneshdental/image/ba/32_thumb.png"
    ];
  
    return (
      <div className="container my-5">
        <h1 className="text-center text-primary mb-5">Gallery</h1>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {images.map((url, idx) => (
            <div key={idx} className="col">
              <div className="card h-100 border-0">
                <img 
                  src={url} 
                  alt={`Gallery ${idx + 1}`} 
                  className="card-img-top img-fluid rounded shadow-sm hover-zoom" 
                  style={{ transition: 'transform 0.3s ease' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default GalleryPage;
  