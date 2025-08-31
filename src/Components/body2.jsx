export function Body2({
  b2_count,
  b2_count2,
  b2_count3,
  b2_count4,
  set_b2_count,
  set_b2_count2,
  set_b2_count3,
  set_b2_count4,
  dispatch,
  dispatchSize1,
  dispatchSize2,
  dispatchSize3,
  dispatchSize4,
  state,
  size1,
  size2,
  size3,
  size4,
}) {
  return (
    <article className="body2">
      <div className="body2__wrapper">
        <h1 className="body2__title">Menu</h1>

        <div className="body2__top">
          <button
            onClick={() => dispatch({ type: "btn1" })}
            className={`body2__select ${
              state.text === "btn1" ? "body2__select--active" : ""
            }`}
          >
            Show All
          </button>
          <button
            onClick={() => dispatch({ type: "btn2" })}
            className={`body2__select ${
              state.text === "btn2" ? "body2__select--active" : ""
            }`}
          >
            Meat
          </button>
          <button
            onClick={() => dispatch({ type: "btn3" })}
            className={`body2__select ${
              state.text === "btn3" ? "body2__select--active" : ""
            }`}
          >
            Vegetarian
          </button>
          <button
            onClick={() => dispatch({ type: "btn4" })}
            className={`body2__select ${
              state.text === "btn4" ? "body2__select--active" : ""
            }`}
          >
            Sea Products
          </button>
          <button
            onClick={() => dispatch({ type: "btn5" })}
            className={`body2__select ${
              state.text === "btn5" ? "body2__select--active" : ""
            }`}
          >
            Mushroom
          </button>
        </div>

        <div className="body2__bottom">
          {/* Блок 1 — оставил как у тебя */}
          <div className="body2__bottom__block body2__bottom__block1 ">
            <img
              src="/body2/italian_pizza.png"
              alt="pizza"
              className="body2__bottom__block__img"
            />
            <h4 className="body2__bottom__block__name">Italian</h4>
            <p className="body2__bottom__block__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>
            <div className="body2__bottom__block__choose">
              <button
                onClick={() => dispatchSize1({ type: "btn1" })}
                className={`body2__bottom__block__choose-item ${
                  size1.text === "btn1"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchSize1({ type: "btn2" })}
                className={`body2__bottom__block__choose-item ${
                  size1.text === "btn2"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchSize1({ type: "btn3" })}
                className={`body2__bottom__block__choose-item ${
                  size1.text === "btn3"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                33
              </button>
            </div>
            <button className="body2__bottom__block__show-ingredients">
              + Ingredients
            </button>
            <div className="body2__bottom__block__cost">
              <span className="body2__bottom__block__cost__money">
                8,35
                <sup className="body2__bottom__block__cost__money__sup">$</sup>
              </span>
              <div className="body2__bottom__block__cost__count">
                <button
                  onClick={() => set_b2_count((prev) => prev - 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  -
                </button>
                <span className="body2__bottom__block__cost__count--number">
                  {b2_count}
                </span>
                <button
                  onClick={() => set_b2_count((prev) => prev + 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  +
                </button>
              </div>
            </div>
            <button className="body2__bottom__block__order-btn">
              Order Now
            </button>
          </div>

          {/* Блок 2 — добавил счётчик */}
          <div className="body2__bottom__block body2__bottom__block2 ">
            <img
              src="/body2/venecia_pizza.png"
              alt="pizza"
              className="body2__bottom__block__img"
            />
            <h4 className="body2__bottom__block__name">Venecia</h4>
            <p className="body2__bottom__block__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>
            <div className="body2__bottom__block__choose">
              <button
                onClick={() => dispatchSize2({ type: "btn1" })}
                className={`body2__bottom__block__choose-item ${
                  size2.text === "btn1"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchSize2({ type: "btn2" })}
                className={`body2__bottom__block__choose-item ${
                  size2.text === "btn2"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchSize2({ type: "btn3" })}
                className={`body2__bottom__block__choose-item ${
                  size2.text === "btn3"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                33
              </button>
            </div>
            <button className="body2__bottom__block__show-ingredients">
              + Ingredients
            </button>
            <div className="body2__bottom__block__cost">
              <span className="body2__bottom__block__cost__money">
                7,35
                <sup className="body2__bottom__block__cost__money__sup">$</sup>
              </span>
              <div className="body2__bottom__block__cost__count">
                <button
                  onClick={() => set_b2_count2((prev) => prev - 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  -
                </button>
                <span className="body2__bottom__block__cost__count--number">
                  {b2_count2}
                </span>
                <button
                  onClick={() => set_b2_count2((prev) => prev + 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  +
                </button>
              </div>
            </div>
            <button className="body2__bottom__block__order-btn">
              Order Now
            </button>
          </div>

          {/* Блок 3 — добавил счётчик */}
          <div className="body2__bottom__block body2__bottom__block3 ">
            <img
              src="/body2/meat_pizza.png"
              alt="pizza"
              className="body2__bottom__block__img"
            />
            <h4 className="body2__bottom__block__name">Meat</h4>
            <p className="body2__bottom__block__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>
            <div className="body2__bottom__block__choose">
              <button
                onClick={() => dispatchSize3({ type: "btn1" })}
                className={`body2__bottom__block__choose-item ${
                  size3.text === "btn1"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchSize3({ type: "btn2" })}
                className={`body2__bottom__block__choose-item ${
                  size3.text === "btn2"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchSize3({ type: "btn3" })}
                className={`body2__bottom__block__choose-item ${
                  size3.text === "btn3"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                33
              </button>
            </div>
            <button className="body2__bottom__block__show-ingredients">
              + Ingredients
            </button>
            <div className="body2__bottom__block__cost">
              <span className="body2__bottom__block__cost__money">
                9,35
                <sup className="body2__bottom__block__cost__money__sup">$</sup>
              </span>
              <div className="body2__bottom__block__cost__count">
                <button
                  onClick={() => set_b2_count3((prev) => prev - 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  -
                </button>
                <span className="body2__bottom__block__cost__count--number">
                  {b2_count3}
                </span>
                <button
                  onClick={() => set_b2_count3((prev) => prev + 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  +
                </button>
              </div>
            </div>
            <button className="body2__bottom__block__order-btn">
              Order Now
            </button>
          </div>

          {/* Блок 4 — добавил счётчик */}
          <div className="body2__bottom__block body2__bottom__block4 ">
            <img
              src="/body2/cheese_pizza.png"
              alt="pizza"
              className="body2__bottom__block__img"
            />
            <h4 className="body2__bottom__block__name">Cheese</h4>
            <p className="body2__bottom__block__descr">
              Filling : onion , potato , tomato
              <br />
              mushrooms , cheese , olives , meat ...
            </p>
            <div className="body2__bottom__block__choose">
              <button
                onClick={() => dispatchSize4({ type: "btn1" })}
                className={`body2__bottom__block__choose-item ${
                  size4.text === "btn1"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                22
              </button>
              <button
                onClick={() => dispatchSize4({ type: "btn2" })}
                className={`body2__bottom__block__choose-item ${
                  size4.text === "btn2"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                28
              </button>
              <button
                onClick={() => dispatchSize4({ type: "btn3" })}
                className={`body2__bottom__block__choose-item ${
                  size4.text === "btn3"
                    ? "body2__bottom__block__choose-item--active"
                    : ""
                }`}
              >
                33
              </button>
            </div>
            <button className="body2__bottom__block__show-ingredients">
              + Ingredients
            </button>
            <div className="body2__bottom__block__cost">
              <span className="body2__bottom__block__cost__money">
                8,35
                <sup className="body2__bottom__block__cost__money__sup">$</sup>
              </span>
              <div className="body2__bottom__block__cost__count">
                <button
                  onClick={() => set_b2_count4((prev) => prev - 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  -
                </button>
                <span className="body2__bottom__block__cost__count--number">
                  {b2_count4}
                </span>
                <button
                  onClick={() => set_b2_count4((prev) => prev + 1)}
                  className="body2__bottom__block__cost__count--add"
                >
                  +
                </button>
              </div>
            </div>
            <button className="body2__bottom__block__order-btn">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
