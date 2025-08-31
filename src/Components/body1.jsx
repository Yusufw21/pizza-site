export function Body1({ b1_toggle, setb1_toggle }) {
  return (
    <article className="body1">
      <div className="body1__wrapper">
        <div className="body1__left">
          <h1 className="body1__text1">
            The fastest <br></br>pizza{" "}
            <img src="/body1/rainbow.png" className="body1__text1-img" />{" "}
            delivery
            <img
              className="body1__text1__arrow"
              src="/body1/arrow.png"
              alt="arrow"
            />
          </h1>
          <p className="body1__text2">
            We will deliver juicy pizza for your family in 30<br></br> minutes ,
            if the courier is late -{" "}
            <span className="body1__text2-text">pizza is free</span>
          </p>
          <label className="body1__vid-label" htmlFor="body1_video">
            Cooking proccess :
          </label>
          <iframe
            className="body1__iframe"
            width="560"
            height="315"
            src="https://www.youtube.com/embed/PCAwJs51D0k?si=o06qQ3PPFLe-xPHe"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
          <div className="body1__toggle">
            <div
              onClick={() => setb1_toggle(false)} // ← ЛЕВАЯ включает false
              className={
                "body1__toggle-left " +
                (!b1_toggle ? "body1__toggle-left__b1_switch_on" : "")
              }
            >
              To order
            </div>

            <div
              onClick={() => setb1_toggle(true)} // ← ПРАВАЯ включает true
              className={
                "body1__toggle-right " +
                (b1_toggle ? "body1__toggle-right__b1_switch_on" : "")
              }
            >
              Pizza menu
            </div>
            <img
              className="body1__toggle__arrow"
              src="/body1/arrow2.png"
              alt="arrow"
            />
          </div>
        </div>
        <div className="body1__right">
          <div className="body1__right__wrapper">
            <img
              src="/body1/banner.png"
              alt="banner"
              className="body1__banner"
            />
            <img src="/body1/friez.png" alt="friez" className="body1__friez" />
          </div>
        </div>
      </div>
    </article>
  );
}
