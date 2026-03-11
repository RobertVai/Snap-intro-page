import React from "react";
import styles from "./Main.module.css";
const Main = () => {
  return (
    <main>
      <div className={styles.heroContainer}>
        <div className={styles.textContainer}>
          <h1>
            Make <br />
            remote work
          </h1>

          <p>
            Get your team in sync,no matter your location. Streamline processes,
            create team rituals, and watch productivity soar.
          </p>

          <button>Learn More</button>
        </div>
        <div className={styles.partners}>
          <img src="public\images\client-databiz.svg" alt="" />
          <img src="public\images\client-audiophile.svg" alt="" />
          <img src="public\images\client-meet.svg" alt="" />
          <img src="public\images\client-maker.svg" alt="" />
        </div>
      </div>

      <div className="imageContainer">
        <img src="\images\image-hero-desktop.png" alt="" />
      </div>
    </main>
  );
};

export default Main;
