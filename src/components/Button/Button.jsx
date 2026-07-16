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
  aria-label={text}
>
  {text}
</button>
  );
}

export default Button;