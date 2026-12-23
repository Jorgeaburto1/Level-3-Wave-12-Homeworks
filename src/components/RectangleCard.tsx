import './RectangleCard.css';

// Mismas props que la SquareCard
type RectangleCardProps = {
  image: string;
  title: string;
  description: string;
  linkText?: string;
};

const RectangleCard = ({ image, title, description, linkText }: RectangleCardProps) => {
  return (
    <div className="rectangle-card">
      <img src={image} alt={title} className="rectangle-card-image" />
      <h3>{title}</h3>
      <p>{description}</p>
      {/* Solo muestra el link si existe linkText */}
      {linkText && <a href="#">{linkText} →</a>}
    </div>
  );
};

export default RectangleCard;