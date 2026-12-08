import "./../styles/SocialsList.css";

export const SocialsList = () => {
  const socials = [
    {
      social: "YouTube",
      description: "Відео, кліпи та музичні прем'єри",
      link: "https://www.youtube.com/@JERRY_HEIL",
    },
    {
      social: "YouTube Music",
      description: "Слухай музику на YouTube Music",
      link: "https://music.youtube.com/@JERRY_HEIL",
    },
    {
      social: "Instagram",
      description: "Фото, stories та моменти з життя",
      link: "https://www.instagram.com/thejerryheil/",
    },
    {
      social: "Telegram",
      description: "Новини та особисті оновлення",
      link: "https://t.me/s/jerryheil",
    },
    {
      social: "TikTok",
      description: "Короткі відео та творчість",
      link: "https://www.tiktok.com/@jerryheil",
    },
    {
      social: "Apple Music",
      description: "Музика в Apple Music",
      link: "https://music.apple.com/ua/artist/jerryheil/1300248034?l=uk",
    },
    {
      social: "Spotify",
      description: "Слухай улюблені треки",
      link: "https://open.spotify.com/artist/71DkA619tW0bpaMi4QBzmr",
    },
    {
      social: "Threads",
      description: "Думки та спілкування",
      link: "https://www.threads.com/@thejerryheil",
    },
    {
      social: "X",
      description: "Оновлення та новини",
      link: "https://x.com/thejerryheil",
    },
    {
      social: "Facebook",
      description: "Сторінка у Facebook",
      link: "https://www.facebook.com/thejerryheil2",
    },
  ];

  return (
    <section className="socials-section">
      <div className="socials-header">
        <span className="socials-subtitle">JERRY HEIL · OFFICIAL SOCIALS</span>
        <h1 className="socials-heading">Jerry Heil у соціальних мережах</h1>
        <p className="socials-description">
          Відкривай світ музики, творчості та натхнення Яни. Усі офіційні
          сторінки артистки — в одному місці.
        </p>
      </div>

      <ul className="socials-list">
        {socials.map((social, index) => (
          <li className="socials-item" key={social.social}>
            <span className="socials-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="socials-content">
              <h2 className="socials-title">{social.social}</h2>
              <p className="socials-text">{social.description}</p>
            </div>

            <a
              className="socials-link"
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Перейти на ${social.social}`}
            >
              <span>Перейти</span>
              <span className="socials-arrow">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
