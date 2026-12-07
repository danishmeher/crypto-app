import React from "react";
import "./footer.css";

const Footer = () => {
  const date = new Date();
  return (
    <div className="footer">
      <p>Copyright @ {date.getFullYear()}, Danish - All Rights Reserved.</p>
    </div>
  );
};

export default Footer;
