export default function Gallery({ images }) {
  return (
    <div className="gallery">
      {images.map((img, index) => (
        <img key={index} src={img.src} alt={img.alt} />
      ))}
    </div>
  );
}