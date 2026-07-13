import "./Button.css";

function Button({
  text,
  type = "primary",
  size = "md",
  onClick,
}) {
  return (
    <button
      className={`custom-btn ${type} ${size}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;