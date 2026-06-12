import { useState } from "react";

const ImageGallery = ({ images = [] }) => {
  const [activo, setActivo] = useState(0);

  if (images.length === 0) return null;

  return (
    <div className="gallery">
      <div className="gallery-thumbs">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`miniatura-${i}`}
            className={i === activo ? "thumb activo" : "thumb"}
            onClick={() => setActivo(i)}
          />
        ))}
      </div>
      <img className="gallery-main" src={images[activo]} alt="producto" />
    </div>
  );
};

export default ImageGallery;
