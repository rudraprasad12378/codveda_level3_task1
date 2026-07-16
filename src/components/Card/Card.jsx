import "./Card.css";

function Card({ title, description }) {
  return (
    <div className="custom-card">

      <div className="card shadow-sm p-4">

        <h4>{title}</h4>

        <p>{description}</p>

        <button className="btn btn-primary">
          Learn More
        </button>

      </div>

    </div>
  );
}

export default Card;