import { Header } from "../components/Header";
import firstPersons from "../data/first-persons.json";
import firstArtists from "../data/first-artists.json";
import firstJereloVideos from "../data/first-jerelo-videos.json";
import "./../styles/Jerelo.css";
import { useState, useEffect } from "react";

export function Jerelo() {
  const [showAllPersons, setShowAllPersons] = useState(false);
  const [showAllArtists, setShowAllArtists] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? firstJereloVideos.length - 1 : prev - 1,
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === firstJereloVideos.length - 1 ? 0 : prev + 1,
    );
  };

  useEffect(() => {
    if (firstJereloVideos.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === firstJereloVideos.length - 1 ? 0 : prev + 1
      );
    }, 7000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <main className="main">
      <div className="jerelo-bg"></div>
      <Header />

      <section className="hero">
        <div className="container">
          <div className="hero-info-wrap">
            <p className="hero-label">JERRY HEIL · MUSIC PROJECT</p>
            <h1 className="hero-title">ДЖЕРЕЛО</h1>
            <h3 className="hero-subtitle">Музика, що народжується в серці.</h3>
            <p className="hero-text">
              Jerelo - творчий проєкт Jerry Heil про силу, українське коріння та
              шлях до себе. Простір, де особисті переживання перетворюються на
              мистецтво, а музика стає джерелом натхнення.
            </p>
          </div>
        </div>
      </section>

      <div className="sections-wrap">
        <section className="people">
          <div className="container people-container">
            <h2 className="title">
              Люди, які пробудили джерело в Палаці спорту — 04.04.2026
            </h2>

            <ul className="people-list">
              {(showAllPersons ? firstPersons : firstPersons.slice(0, 5)).map(
                (person, index) => (
                  <li
                    className="person-item"
                    key={person.name}
                    style={{ "--i": index }}
                  >
                    <h3 className="person-info">
                      {person.name} — {person.position}
                    </h3>

                    {person.instagram && (
                      <a
                        href={`https://www.instagram.com/${person.instagram.replace("@", "")}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <svg
                          className="icon-instagram"
                          xmlns="http://w3.org"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-label="Instagram"
                        >
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                        </svg>
                      </a>
                    )}
                  </li>
                ),
              )}
            </ul>
            <button
              type="button"
              onClick={() => setShowAllPersons(!showAllPersons)}
              className="showBtn"
            >
              {showAllPersons ? "Показати менше" : "Показати всіх учасників"}
            </button>
          </div>
        </section>

        <section className="people">
          <div className="container people-container">
            <h2 className="title">
              Запрошені артисти, які доповнили шоу — 04.04.2026
            </h2>

            <ul className="people-list">
              {(showAllArtists ? firstArtists : firstArtists.slice(0, 3)).map(
                (person, index) => (
                  <li
                    className="person-item"
                    key={person.name}
                    style={{ "--i": index }}
                  >
                    <h3 className="person-info">
                      {person.name} — {person.position}
                    </h3>

                    {person.instagram && (
                      <a
                        href={`https://www.instagram.com/${person.instagram.replace("@", "")}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <svg
                          className="icon-instagram"
                          xmlns="http://w3.org"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          aria-label="Instagram"
                        >
                          <rect
                            width="20"
                            height="20"
                            x="2"
                            y="2"
                            rx="5"
                            ry="5"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                        </svg>
                      </a>
                    )}
                  </li>
                ),
              )}
            </ul>

            <button
              type="button"
              onClick={() => setShowAllArtists(!showAllArtists)}
              className="showBtn"
            >
              {showAllArtists ? "Показати менше" : "Показати всіх артистів"}
            </button>
          </div>
        </section>
        <section className="videos">
          <div className="container">
            <h2 className="title">Запис виступу</h2>
          </div>

          <div className="carousel-wrap">
            <button
              className="carousel-button prev"
              onClick={prevSlide}
              aria-label="Попереднє зображення"
            >
              &#10094;
            </button>
            <div className="carousel">
              <div
                className="carousel-track"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {firstJereloVideos.map((firstJereloVideo) => (
                  <div className="carousel-slide" key={firstJereloVideo.id}>
                    <img
                      className="carousel-card-img"
                      loading="lazy"
                      src={`/photos/POS-videos/${firstJereloVideo.id}.webp`}
                      alt={firstJereloVideo.name}
                    />
                    <div className="carousel-info-wrap">
                      <h3 className="carousel-card-name">
                        {firstJereloVideo.name}
                      </h3>
                      <a
                        className="carousel-card-link"
                        href={firstJereloVideo.video}
                      >
                        Переглянути
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
        className="carousel-button next"
        onClick={nextSlide}
        aria-label="Наступне зображення"
      >
        &#10095;
      </button>
          </div>
        </section>
        <footer className="footer">
        <div className="container">
          <img
            className="footer-img"
            src="/photos/jerelo/jerelo-footer-bg.webp"
            alt="JERELO"
          />
        </div>
      </footer>
      </div>
    </main>
  );
}
