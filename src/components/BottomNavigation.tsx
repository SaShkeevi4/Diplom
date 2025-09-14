import React from "react";

const BottomNavigation = () => {
  const links = ["COMPANY", "NEW", "HELP", "GOODIES", "ACCOUNT", "FOLLOW US"];

  return (
    <div className="bottom-bar">
      <footer className="app-footer">
        <div className="footer-links">
          {links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default BottomNavigation;
