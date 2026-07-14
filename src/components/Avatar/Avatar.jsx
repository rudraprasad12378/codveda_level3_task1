import "./Avatar.css";

function Avatar({
  image,
  name,
  size = "md",
}) {
  return (
    <div className="avatar-container">
      <img
        src={image}
        alt={name}
        className={`avatar ${size}`}
      />
      <p>{name}</p>
    </div>
  );
}

export default Avatar;