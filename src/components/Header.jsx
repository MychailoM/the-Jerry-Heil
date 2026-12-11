import { Link, NavLink } from "react-router-dom";
import "./../styles/Header.css";
import { useState } from "react";

export function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <header className={mobileMenu?"header active": "header"}>
      <div className="container header-container">
        <div className="header-logo-wrap">
          <Link className="header-logo" to="/">
            Jerry Heil
          </Link>
        </div>
        <nav className="header-nav">
          <ul className="header-nav-list">
            <li className="header-nav-item">
              <NavLink to="/" className="header-nav-link">
                Головна
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink to="/bio" className="header-nav-link">
                Біографія
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink to="/socials" className="header-nav-link">
                Соц.Мережі
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink to="/songs" className="header-nav-link">
                Музика
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink to="/quiz" className="header-nav-link">
                Вікторина
              </NavLink>
            </li>
          </ul>

          <button onClick={() => setMobileMenu(!mobileMenu)} className={mobileMenu?"burger-btn active": "burger-btn"} type="button">
            <span className="burger-btn-line"></span>
            <span className="burger-btn-line"></span>
            <span className="burger-btn-line"></span>
          </button>
        </nav>
      </div>  
      {mobileMenu === true ? 
      <div className="mobileMenu">
        <ul className="mobileMenu-nav-list">
            <li className="mobileMenu-nav-item">
              <NavLink onClick={() => setMobileMenu(false)} to="/" className="header-nav-link">
                Головна
              </NavLink>
            </li>
            <li className="mobileMenu-nav-item">
              <NavLink onClick={() => setMobileMenu(false)} to="/bio" className="header-nav-link">
                Біографія
              </NavLink>
            </li>
            <li className="mobileMenu-nav-item">
              <NavLink onClick={() => setMobileMenu(false)} to="/socials" className="header-nav-link">
                Соц.Мережі
              </NavLink>
            </li>
            <li className="mobileMenu-nav-item">
              <NavLink onClick={() => setMobileMenu(false)} to="/songs" className="header-nav-link">
                Музика
              </NavLink>
            </li>
            <li className="mobileMenu-nav-item">
              <NavLink onClick={() => setMobileMenu(false)} to="/quiz" className="header-nav-link">
                Вікторина
              </NavLink>
            </li>
          </ul>
      </div>
      : <></>}    
    </header>
  );
}
