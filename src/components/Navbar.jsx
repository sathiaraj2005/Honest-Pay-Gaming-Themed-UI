import React, { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { Search } from "lucide-react";

// Full list of game suggestions
const gameSuggestions = [
  "Carrom", "Card", "Chess", "Checkers", "Cricket",
  "Soccer", "Call of Duty", "Clash Royale", "Candy Crush",
  "Counter Strike", "Dota 2", "Dominoes", "Dragon Ball",
  "Among Us", "Age of Empires",
  
];

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = gameSuggestions.filter((game) =>
    game.toLowerCase().startsWith(query.toLowerCase())
  );

  return (
    <NavWrapper>
      <div className="navbar-content">
        {/* Left */}
        <div className="left">
          <Link to="/dashboard" className="logo">
            <span className="honest">HONEST </span>
            <span className="pay">PAY</span>
          </Link>
          <span className="subtitle hidden sm:inline">
            Gaming tournaments marketplace
          </span>
        </div>

        {/* Middle */}
        <nav className="middle">
          <div className="links-wrapper">
            <Link to="/dashboard" className="link">Browse</Link>
            <Link to="/myevents" className="link">My Events</Link>
            <Link to="/wallet" className="link">Wallet</Link>
            <Link to="/support" className="link">Support</Link>
          </div>
          <button className="profile-btn">Profile</button>
        </nav>

        {/* Right: Search */}
        <div className="right">
          <div className="search-box">
            <Search className="icon" size={18} />
            <input
              type="text"
              placeholder="Search games, e.g. chess"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
              onFocus={() => query && setShowSuggestions(true)}
            />
            {showSuggestions && query && filteredSuggestions.length > 0 && (
              <ul className="suggestions">
                {filteredSuggestions.map((item, index) => (
                  <li
                    key={index}
                    onMouseDown={() => {
                      setQuery(item);
                      setShowSuggestions(false);
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </NavWrapper>
  );
};

const NavWrapper = styled.header`
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 12px 20px;
  background: black;
  backdrop-filter: blur(12px);

.navbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between; 
  gap: 20px;
}

.left {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.logo {
  font-family: 'Bebas Neue', cursive;
  font-size: 30px;
  text-transform: uppercase;
  letter-spacing: 1px;
  text-decoration: none;
  display: flex;
  align-items: center;
}

.honest { color: white; }
.pay { color: #ff0000; }

.subtitle {
  font-family: 'Nunito', sans-serif;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.65);
  font-weight: 400;
}

.middle {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
  justify-content: flex-start; 
  padding-left: 720px;
}

.links-wrapper { display: flex; gap: 26px; }

.link {
  font-family: 'Nunito', sans-serif;
  font-size: 15px;
  font-weight: 500;
  color: white;
  text-decoration: none;
  transition: 0.25s ease;
}
.link:hover { color: #ff0000; }

.profile-btn {
  padding: 7px 16px;
  border-radius: 10px;
  background: white;
  color: black;
  font-size: 15px;
  font-weight: 700;
  transition: all 0.2s ease;
  border: 2px solid white;
  cursor: pointer;
  font-family: 'Nunito', sans-serif;
}
.profile-btn:hover {
  color: white;
  background: #ff0000;
  border: 2px solid #ff0000;
  box-shadow: 0 8px 20px rgba(0,0,0,0.25);
}
.profile-btn:active { transform: scale(0.97); }

.right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: 220px;
  margin-right: 20px;
}

.search-box {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 10px;
  padding: 5px 10px;
  gap: 6px;
  min-width: 200px;
  transition: all 0.2s ease;
  position: relative; /* needed for suggestions */
}
.search-box:hover { cursor: pointer; }

.search-box input:focus { outline: none; border-radius: 10px; }

.search-box .icon { color: #aaa; }

.search-box input {
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  width: 100%;
  color: white;
}

.search-box:focus-within {
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 0 4px rgba(255,255,255,0.15);
  transition: all 0.2s ease;
}

.search-box input::placeholder { color: rgba(220, 220, 220, 0.5); }

/* Suggestions dropdown */
.suggestions {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: black;
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 0 0 10px 10px;
  max-height: 200px;
  overflow-y: auto;
  z-index: 50;
}
.suggestions li {
  padding: 8px 10px;
  cursor: pointer;
  color: white;
  font-size: 14px;
}
.suggestions li:hover { background: rgba(255,255,255,0.1); }
`;

export default Navbar;
