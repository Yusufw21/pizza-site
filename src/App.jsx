import "./App.css";
import { useState, useEffect, useReducer, useRef } from "react";
import { Header } from "./Components/header";
import { Body1 } from "./Components/body1";
import { Body2 } from "./Components/body2";
import { b2_count1 } from "./Hooks/b2-count1";
import { b2__count2 } from "./Hooks/b2-count2";
import { b2__count3 } from "./Hooks/b2-count3";
import { b2__count4 } from "./Hooks/b2-count4";
import { Body3 } from "./Components/body3";
import { Body4 } from "./Components/body4";
import { useMediaQuery } from "./Functions/display_inch";
import { b3CounterReducer } from "./assets/Reducers/body3_counter_red";
import { sizeReducer } from "./assets/Reducers/size_reducer";
import { b2_reducer1 } from "./assets/Reducers/menu_reducers";
import { Body5 } from "./Components/body5";

export default function App() {
  const [b1_toggle, setb1_toggle] = useState(false);
  const [burger, setBurger] = useState(false);
  const [b2_count, set_b2_count] = useState(0);
  const [b2_count2, set_b2_count2] = useState(0);
  const [b2_count3, set_b2_count3] = useState(0);
  const [b2_count4, set_b2_count4] = useState(0);

  b2_count1(b2_count, set_b2_count);
  b2__count2(b2_count2, set_b2_count2);
  b2__count3(b2_count3, set_b2_count3);
  b2__count4(b2_count4, set_b2_count4);

  sizeReducer;

  b3CounterReducer;

  useMediaQuery();

  const [b3Size1, dispatchB3Size1] = useReducer(sizeReducer, { text: "" });
  const [b3Size2, dispatchB3Size2] = useReducer(sizeReducer, { text: "" });
  const [b3Size3, dispatchB3Size3] = useReducer(sizeReducer, { text: "" });
  const [b3Size4, dispatchB3Size4] = useReducer(sizeReducer, { text: "" });

  const [b3_count1, dispatchB3Count1] = useReducer(b3CounterReducer, 0);
  const [b3_count2, dispatchB3Count2] = useReducer(b3CounterReducer, 0);
  const [b3_count3, dispatchB3Count3] = useReducer(b3CounterReducer, 0);
  const [b3_count4, dispatchB3Count4] = useReducer(b3CounterReducer, 0);

  const [state, dispatch] = useReducer(b2_reducer1, { text: "" });
  const [size1, dispatchSize1] = useReducer(sizeReducer, { text: "" });
  const [size2, dispatchSize2] = useReducer(sizeReducer, { text: "" });
  const [size3, dispatchSize3] = useReducer(sizeReducer, { text: "" });
  const [size4, dispatchSize4] = useReducer(sizeReducer, { text: "" });

  const isDesktop = useMediaQuery("(min-width: 1060px)");
  const isTablet = useMediaQuery("(min-width: 620px) and (max-width: 1059px)");
  const isMobile = useMediaQuery("(max-width: 619px)");

  return (
    <div className="website">
      <Header
        burger={burger}
        setBurger={setBurger}
        isDesktop={isDesktop}
        isMobile={isMobile}
        isTablet={isTablet}
      />
      <Body1 b1_toggle={b1_toggle} setb1_toggle={setb1_toggle} />
      <Body2
        b2_count={b2_count}
        b2_count2={b2_count2}
        b2_count3={b2_count3}
        b2_count4={b2_count4}
        set_b2_count={set_b2_count}
        set_b2_count2={set_b2_count2}
        set_b2_count3={set_b2_count3}
        set_b2_count4={set_b2_count4}
        dispatch={dispatch}
        dispatchSize1={dispatchSize1}
        dispatchSize2={dispatchSize2}
        dispatchSize3={dispatchSize3}
        dispatchSize4={dispatchSize4}
        state={state}
        size1={size1}
        size2={size2}
        size3={size3}
        size4={size4}
      />
      <Body3
        b3Size1={b3Size1}
        b3Size2={b3Size2}
        b3Size3={b3Size3}
        b3Size4={b3Size4}
        dispatchB3Size1={dispatchB3Size1}
        dispatchB3Size2={dispatchB3Size2}
        dispatchB3Size3={dispatchB3Size3}
        dispatchB3Size4={dispatchB3Size4}
        b3_count1={b3_count1}
        b3_count2={b3_count2}
        b3_count3={b3_count3}
        b3_count4={b3_count4}
        dispatchB3Count1={dispatchB3Count1}
        dispatchB3Count2={dispatchB3Count2}
        dispatchB3Count3={dispatchB3Count3}
        dispatchB3Count4={dispatchB3Count4}
      />
      <Body4 />
      <Body5 />
      <footer className="footer">
        <div className="footer__wrapper">
          <div className="footer__top">
            <div className="footer__top__block1">
              <span className="footer__top__block1--logo">pizzashop</span>
            </div>
            <div className="footer__top__block2">
              <span className="footer__top__block2__text footer__top__block2__text1">
                Home
              </span>
              <span className="footer__top__block2__text">To order</span>
              <span className="footer__top__block2__text">About us</span>
              <span className="footer__top__block2__text">Events</span>
              <span className="footer__top__block2__text">Menu</span>
            </div>
            <div className="footer__top__block3">
              <span className="footer__top__block3__text footer__top__block3__text1">
                Events
              </span>
              <span className="footer__top__block3__text">
                3 Pizza 1 Free Coffee
              </span>
              <span className="footer__top__block3__text">
                2 Pizza for 1 Price
              </span>
              <span className="footer__top__block3__text">Kitchen Tour</span>
            </div>
            <div className="footer__top__block4">
              <span className="footer__top__block4__text footer__top__block4__text1">
                Menu
              </span>
              <span className="footer__top__block4__text">Show us</span>
              <span className="footer__top__block4__text">Seaproducts</span>
              <span className="footer__top__block4__text">Vegan</span>
              <span className="footer__top__block4__text">Meat</span>
            </div>
            <div className="footer__top__block5">
              <span className="footer__top__block5__text footer__top__block5__text1">
                About us
              </span>
              <span className="footer__top__block5__text">Our history</span>
              <span className="footer__top__block5__text">Why we?</span>
            </div>
          </div>
          <div className="footer__bottom">
            <p className="footer__bottom__number">+7 (937) 333-55-33</p>
            <img
              src="/footer/messengers.png"
              alt="img"
              className="footer__bottom__social-medias"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
