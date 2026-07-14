import "./Alert.css";

function Alert({ message, type = "success" }) {
  return (
    <div className={`alert-custom ${type}`}>
      {message}
    </div>
  );
}

export default Alert;