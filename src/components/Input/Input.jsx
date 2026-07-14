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
    />
  );
}

export default Input;