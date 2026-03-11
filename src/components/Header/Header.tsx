import React from "react";
import styles from "./Header.module.css";
import { useState } from "react";

type Menu = "features" | "company" | null;
const Header = () => {
  const [open, setOpen] = useState<Menu>(null);

  const toggleMenu = (menu: Menu) => {
    setOpen(open === menu ? null : menu);
  };
  return (
    <header>
      <div className={styles.topNav}>
        <div className={styles.logo}>
          <img src="\images\logo.svg" alt="" />
        </div>
        <nav>
          <ul>
            <li onClick={() => toggleMenu("features")}>
              Features
              {open === "features" ? (
                <img
                  className={styles.arrow}
                  src="images\icon-arrow-up.svg"
                  alt=""
                />
              ) : (
                <img
                  className={styles.arrow}
                  src="\images\icon-arrow-down.svg"
                  alt=""
                />
              )}
              {open === "features" && (
                <ul className={styles.dropdown}>
                  <li>Todo List</li>
                  <li>Calendar</li>
                  <li>Reminders</li>
                  <li>Planning</li>
                </ul>
              )}
            </li>
            <li onClick={() => toggleMenu("company")}>
              Company
              {open === "company" ? (
                <img
                  className={styles.arrow}
                  src="images\icon-arrow-up.svg"
                  alt=""
                />
              ) : (
                <img
                  className={styles.arrow}
                  src="\images\icon-arrow-down.svg"
                  alt=""
                />
              )}
              {open === "company" && (
                <ul className={styles.dropdown}>
                  <li>History</li>
                  <li>Team</li>
                  <li>Blog</li>
                </ul>
              )}
            </li>
            <li>Careers</li>
            <li>About</li>
          </ul>
        </nav>
      </div>
      <div className={styles.navButtons}>
        <button className={styles.burgerButton}>
          <img src="\images\icon-menu.svg" alt="" />
        </button>
        <button className={styles.loginButton}>Login</button>
        <button className={styles.registerButton}>Register</button>
      </div>
    </header>
  );
};

export default Header;
