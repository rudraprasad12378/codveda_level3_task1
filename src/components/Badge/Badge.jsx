import "./Badge.css";

function Badge({ text, color = "primary" }) {
  return (
    <span className={`badge-custom ${color}`}>
      {text}
    </span>
  );
}

export default Badge;