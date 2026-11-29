import { Header } from "../components/Header";
import "./../styles/Jerelo.css";

export function Jerelo() {
  return (
    <main className="main">
      <div className="jerelo-bg"></div>
      <Header />

      <section className="hero">
        <div className="container hero-container">
          <div className="hero-img-wrap">
            <img
              src="/photos/jerelo/jerelo.png"
              className="hero-img"
              alt="Візуальний образ музичного проєкту Jerry Heil «Джерело»"
            />
          </div>
          <div className="hero-info-wrap">
            <p className="hero-label">JERRY HEIL · MUSIC PROJECT</p>
            <h1 className="hero-title">
              ДЖЕРЕЛО <span className="hero-title-line"></span>
            </h1>
            <h3 className="hero-subtitle">
              Музика, що народжується зсередини.
            </h3>
            <p className="hero-text">
              Творчий проєкт Jerry Heil про силу, українське коріння та шлях до
              себе. Простір, де особисті переживання перетворюються на
              мистецтво, а музика стає джерелом натхнення.
            </p>
          </div>
        </div>
      </section>
      <section className="people">
        <div className="container">
          <h2 className="people-title">Люди, які стали джерелом шоу в Палаці музики — 04.04.2026</h2>

        </div>
      </section>
    </main>
  );
}
