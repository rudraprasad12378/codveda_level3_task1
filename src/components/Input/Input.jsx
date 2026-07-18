import "./Input.css";

function Input({
  placeholder,
  type = "text",
}) {
  return (
    <input
  className="custom-input"
  type={type}
  placeholder={placeholder}
  aria-label={placeholder}
/>
  );
}

export default Input;
