// Definimos qué props recibe la SquareCard
type SquareCardProps = {
  image: string;
  title: string;
  description: string;
  linkText?: string; // el "?" significa que es opcional
};

const SquareCard = ({ image, title, description, linkText }: SquareCardProps) => {
  return (
    <div className="square-card">
      <img src={image} alt={title} className="square-card-image" />
      <h3>{title}</h3>
      <p>{description}</p>
      {/* Solo muestra el link si existe linkText */}
      {linkText && <a href="#">{linkText} →</a>}
    </div>
  );
};

export default SquareCard;