import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import { hide_burger_menu_hook } from "../Hooks/hide_burger_menu_1060px";
import { resizeEraser } from "../Functions/1060px_menu_hider";
import { Scroll_Eraser_Burger } from "../Hooks/burger_scroll_block";

export function Header({ burger, setBurger, isDesktop, isMobile, isTablet }) {
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);

  // Включаем анимации после загрузки компонента
  useEffect(() => {
    const timer = setTimeout(() => {
      setTransitionsEnabled(true);
    }, 50); // Небольшая задержка для предотвращения мерцания

    return () => clearTimeout(timer);
  }, []);

  // SCROLL-ERASER-EFFECT
  Scroll_Eraser_Burger(burger);

  // SCROLL-ERASER-FUNCTION
  resizeEraser(setBurger);

  // BURGER_MENU-HIDE-UP->1060px-EFFECT
  hide_burger_menu_hook(resizeEraser);

  return (
    <header className="website__header">
      <div className="website__header-wrapper">
        {isDesktop && (
          <>
            <img className="website__logo" src="/header/logo.png" alt="logo" />
            <ul className="website__menublock">
              <li className="website__menublock__item">Home</li>
              <li className="website__menublock__item">Menu</li>
              <li className="website__menublock__item">Events</li>
              <li className="website__menublock__item">About us</li>
            </ul>
            <div className="website__auth">
              <button className="website__auth__log-in">Log in</button>
              <button className="website__auth__auth-bag">
                <img
                  className="website__auth__auth-bag__img"
                  src="/header/bag.png"
                  alt="back"
                />
              </button>
            </div>
          </>
        )}
        {isTablet && (
          <>
            <img className="website__logo" src="/header/logo.png" alt="logo" />
            <div className="website__auth">
              <button
                onClick={() => setBurger(true)}
                className="website__auth__burger"
              >
                <img
                  className="website__auth__burger-img"
                  src="/header/burger.png"
                />
              </button>
              <button className="website__auth__auth-bag">
                <img
                  className="website__auth__auth-bag__img"
                  src="/header/bag.png"
                  alt="back"
                />
              </button>
            </div>
          </>
        )}
        {isMobile && (
          <>
            <img className="website__logo" src="/header/logo.png" alt="logo" />
            <div className="website__auth">
              <button
                onClick={() => setBurger(true)}
                className="website__auth__burger"
              >
                <img
                  className="website__auth__burger-img"
                  src="/header/burger.png"
                />
              </button>
              <button className="website__auth__auth-bag">
                <img
                  className="website__auth__auth-bag__img"
                  src="/header/bag.png"
                  alt="back"
                />
              </button>
            </div>
          </>
        )}
      </div>
      <nav
        className={`website__header__menu-sidebar ${
          burger ? "burger_open" : ""
        } ${transitionsEnabled ? "transitions-enabled" : ""}`}
      >
        <ul className="website__header__menu-sidebar__list">
          <li className="website__header__menu-sidebar__list__item">Home</li>
          <li className="website__header__menu-sidebar__list__item">Menu</li>
          <li className="website__header__menu-sidebar__list__item">Events</li>
          <li className="website__header__menu-sidebar__list__item">
            About us
          </li>
          <button className="website__header__menu-sidebar__list__log-in">
            Log in
          </button>
        </ul>
        <button
          onClick={() => setBurger(false)}
          className="website__header__menu-sidebar__exit"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </nav>
    </header>
  );
}
