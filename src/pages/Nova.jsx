import { Header } from "../components/Header";
import "./../styles/Nova.css";

export function Nova() {
  return (
    <main className="nova">
      <div className="nova-bg"></div>
      <Header />
      <section className="nova-hero">
        <div className="container">
          <div className="nova-hero-content">
            <h2 className="nova-hero-subtitle">Музика нового покоління</h2>
            <h1 className="nova-hero-title">NOVA MUSIC</h1>
            <p className="nova-hero-description">
              Дім для музикантів, які пишуть серцем і не випускають пісні просто
              заради релізу. Тут команда бере на себе всі буденні турботи, щоб
              артист міг вільно творити й нести свою місію.
            </p>
            <a
              className="nova-instagram-link"
              href="https://www.instagram.com/novamusic.ua/"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="nova-instagram-icon"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.88 2.12a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </section>
      <section className="about">
        <div className="container">
          <h2 className="about-title">Про лейбл</h2>
          <div className="history-wrap">
            <div className="history-card">
              <h4 className="history-card-subtitle">історія та засновники</h4>
              <h3 className="history-card-title">Як усе почалося</h3>
              <p className="history-card-text">
                Незалежний український музичний лейбл NOVA MUSIC був заснований
                у квітні та офіційно презентований у липні 2023 року співачкою й
                авторкою пісень <strong>Jerry Heil (Яною Шемаєвою)</strong>{" "}
                разом із музичним журналістом{" "}
                <strong>Тарасом Себестяновичем</strong>.
                <br />
                <br />
                Латинське слово <em>«Nova»</em> означає новий початок — саме цю
                ідею команда заклала в основу проєкту, ставши стартовим
                майданчиком для самобутніх артистів, зокрема першої резидентки
                лейблу — співачки <strong>Vitaliia</strong>.
              </p>
            </div>
            <div className="history-card">
              <h4 className="history-card-subtitle">мета та філософія</h4>
              <h3 className="history-card-title">Чесність понад усе</h3>
              <p className="history-card-text">
                Головна місія NOVA MUSIC — підтримувати музикантів, які
                створюють музику від душі, і допомагати українській сцені
                звучати на світовому рівні.
                <br />
                <br />
                Команда бере на себе дистрибуцію, промоцію, стратегію та всі
                адміністративні процеси, звільняючи артиста від рутини, щоб він
                міг повністю зосередитися на творчості й власній місії.
              </p>
            </div>
          </div>
          <div className="nova-about-facts">
            <div className="nova-fact-item nova-year">
              <span className="nova-fact-value">2023</span>
              <span className="nova-fact-desc">Рік заснування лейблу</span>
            </div>

            <div className="nova-fact-item nova-founders-card">
              <span className="nova-fact-value">Співзасновники проєкту</span>

              <div className="nova-founders-list">
                <div className="nova-founder">
                  <span className="nova-founder-name">Jerry Heil</span>
                  <a
                    className="nova-founder-link"
                    href="https://www.instagram.com/thejerryheil/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="nova-instagram-icon"
                    >
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.88 2.12a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
                    </svg>
                  </a>
                </div>

                <div className="nova-founder">
                  <span className="nova-founder-name">Тарас Себестянович</span>
                  <a
                    className="nova-founder-link"
                    href="https://www.instagram.com/taras_seb/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                      className="nova-instagram-icon"
                    >
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.88 2.12a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="container">
          <img
            className="footer-img"
            src="/photos/nova/nova-footer.webp"
            alt="NOVA"
          />
        </div>
      </footer>
    </main>
  );
}
