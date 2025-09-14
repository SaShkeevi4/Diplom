import React, { useState } from "react";

type TopNavigationProps = {
  onSearch: (query: string) => void;
  onLogoClick: () => void;
};

const TopNavigation = ({ onSearch, onLogoClick }: TopNavigationProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = ["Home", "Live", "Music", "Charts", "Events", "Features"];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="top-bar">
      <div className="top-bar-content">
        <h1 className="logo" onClick={onLogoClick}>
          last.fm
        </h1>

        <nav className="nav-links">
          <div className="header-links">
            {navLinks.map((link) => (
              <span key={link} className="nav-link">
                {link}
              </span>
            ))}
          </div>
        </nav>

        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="Search for artists, tracks, albums"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="search-button" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopNavigation;
