import "./Card.css";

function Card({ title, description }) {
  return (
    <div className="custom-card">
      <h4>{title}</h4>

      <p>{description}</p>

      <button className="btn btn-primary">
        Learn More
      </button>

    </div>
  );
}

export default Card;