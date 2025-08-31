export function Body3({
  b3Size1,
  b3Size2,
  b3Size3,
  b3Size4,
  dispatchB3Size1,
  dispatchB3Size2,
  dispatchB3Size3,
  dispatchB3Size4,
  b3_count1,
  b3_count2,
  b3_count3,
  b3_count4,
  dispatchB3Count1,
  dispatchB3Count2,
  dispatchB3Count3,
  dispatchB3Count4,
}) {
  return (
    <article className="body3">
      <div className="body3__wrapper">
        <div className="body3__top">
          <span className="body3__top__text">Most popular pizza</span>
        </div>

        <div className="body3__bottom">
          {/* 1) Argentina */}
          <div className="body3__card body3__card--1">
            <img
              src="/body3/Argentina.png"
              alt="Argentina pizza"
              className="body3__card__img"
            />
            <h4 className="body3__card__name">Argentina</h4>
            <p className="body3__card__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>

            <div className="body3__card__sizes">
              <button
                onClick={() => dispatchB3Size1({ type: "btn1" })}
                className={`body3__card__size ${
                  b3Size1.text === "btn1" ? "body3__card__size--active" : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchB3Size1({ type: "btn2" })}
                className={`body3__card__size ${
                  b3Size1.text === "btn2" ? "body3__card__size--active" : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchB3Size1({ type: "btn3" })}
                className={`body3__card__size ${
                  b3Size1.text === "btn3" ? "body3__card__size--active" : ""
                }`}
              >
                33
              </button>
            </div>

            <button className="body3__card__ingredients">+ Ingredients</button>

            <div className="body3__card__cost">
              <span className="body3__card__price">
                8,35<sup className="body3__card__price-sup">$</sup>
              </span>
              <div className="body3__card__counter">
                <button
                  onClick={() => dispatchB3Count1({ type: "dec" })}
                  className="body3__card__counter-btn"
                >
                  -
                </button>
                <span className="body3__card__counter-num">{b3_count1}</span>
                <button
                  onClick={() => dispatchB3Count1({ type: "inc" })}
                  className="body3__card__counter-btn"
                >
                  +
                </button>
              </div>
            </div>

            <button className="body3__card__order">Order Now</button>
          </div>

          {/* 2) Gribnaya */}
          <div className="body3__card body3__card--2">
            <img
              src="/body3/Gribnaya.png"
              alt="Gribnaya pizza"
              className="body3__card__img"
            />
            <h4 className="body3__card__name">Gribnaya</h4>
            <p className="body3__card__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>

            <div className="body3__card__sizes">
              <button
                onClick={() => dispatchB3Size2({ type: "btn1" })}
                className={`body3__card__size ${
                  b3Size2.text === "btn1" ? "body3__card__size--active" : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchB3Size2({ type: "btn2" })}
                className={`body3__card__size ${
                  b3Size2.text === "btn2" ? "body3__card__size--active" : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchB3Size2({ type: "btn3" })}
                className={`body3__card__size ${
                  b3Size2.text === "btn3" ? "body3__card__size--active" : ""
                }`}
              >
                33
              </button>
            </div>

            <button className="body3__card__ingredients">+ Ingredients</button>

            <div className="body3__card__cost">
              <span className="body3__card__price">
                7,35<sup className="body3__card__price-sup">$</sup>
              </span>
              <div className="body3__card__counter">
                <button
                  onClick={() => dispatchB3Count2({ type: "dec" })}
                  className="body3__card__counter-btn"
                >
                  -
                </button>
                <span className="body3__card__counter-num">{b3_count2}</span>
                <button
                  onClick={() => dispatchB3Count2({ type: "inc" })}
                  className="body3__card__counter-btn"
                >
                  +
                </button>
              </div>
            </div>

            <button className="body3__card__order">Order Now</button>
          </div>

          {/* 3) Tomato */}
          <div className="body3__card body3__card--3">
            <img
              src="/body3/Tomato.png"
              alt="Tomato pizza"
              className="body3__card__img"
            />
            <h4 className="body3__card__name">Tomato</h4>
            <p className="body3__card__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>

            <div className="body3__card__sizes">
              <button
                onClick={() => dispatchB3Size3({ type: "btn1" })}
                className={`body3__card__size ${
                  b3Size3.text === "btn1" ? "body3__card__size--active" : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchB3Size3({ type: "btn2" })}
                className={`body3__card__size ${
                  b3Size3.text === "btn2" ? "body3__card__size--active" : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchB3Size3({ type: "btn3" })}
                className={`body3__card__size ${
                  b3Size3.text === "btn3" ? "body3__card__size--active" : ""
                }`}
              >
                33
              </button>
            </div>

            <button className="body3__card__ingredients">+ Ingredients</button>

            <div className="body3__card__cost">
              <span className="body3__card__price">
                9,35<sup className="body3__card__price-sup">$</sup>
              </span>
              <div className="body3__card__counter">
                <button
                  onClick={() => dispatchB3Count3({ type: "dec" })}
                  className="body3__card__counter-btn"
                >
                  -
                </button>
                <span className="body3__card__counter-num">{b3_count3}</span>
                <button
                  onClick={() => dispatchB3Count3({ type: "inc" })}
                  className="body3__card__counter-btn"
                >
                  +
                </button>
              </div>
            </div>

            <button className="body3__card__order">Order Now</button>
          </div>

          {/* 4) Italian x2 */}
          <div className="body3__card body3__card--4">
            <img
              src="/body3/Italian2X.png"
              alt="Italian x2 pizza"
              className="body3__card__img"
            />
            <h4 className="body3__card__name">Italian x2</h4>
            <p className="body3__card__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>

            <div className="body3__card__sizes">
              <button
                onClick={() => dispatchB3Size4({ type: "btn1" })}
                className={`body3__card__size ${
                  b3Size4.text === "btn1" ? "body3__card__size--active" : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchB3Size4({ type: "btn2" })}
                className={`body3__card__size ${
                  b3Size4.text === "btn2" ? "body3__card__size--active" : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchB3Size4({ type: "btn3" })}
                className={`body3__card__size ${
                  b3Size4.text === "btn3" ? "body3__card__size--active" : ""
                }`}
              >
                33
              </button>
            </div>

            <button className="body3__card__ingredients">+ Ingredients</button>

            <div className="body3__card__cost">
              <span className="body3__card__price">
                8,35<sup className="body3__card__price-sup">$</sup>
              </span>
              <div className="body3__card__counter">
                <button
                  onClick={() => dispatchB3Count4({ type: "dec" })}
                  className="body3__card__counter-btn"
                >
                  -
                </button>
                <span className="body3__card__counter-num">{b3_count4}</span>
                <button
                  onClick={() => dispatchB3Count4({ type: "inc" })}
                  className="body3__card__counter-btn"
                >
                  +
                </button>
              </div>
            </div>

            <button className="body3__card__order">Order Now</button>
          </div>
        </div>
      </div>
    </article>
  );
}
