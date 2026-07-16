import "./Footer.css";

function Footer({
  brand = "TechNova UI Kit",
  year = new Date().getFullYear(),
}) {
  return (
    <footer className="footer">
      <p>
        © {year} {brand}. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;