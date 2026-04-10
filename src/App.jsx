import React from 'react'

const projects = [
  {
    title: 'Коммерческая съёмка для бренда',
    category: 'Имиджевый ролик / реклама',
    description:
      'Ролики для брендов, продуктов и бизнеса с акцентом на подачу, визуал и понятный оффер.',
    video: 'https://player.vimeo.com/video/1182032219',
  },
  {
    title: 'Контент для личного бренда',
    category: 'Reels / Shorts / вертикальный контент',
    description:
      'Регулярный контент для креаторов, экспертов и предпринимателей под охваты, узнаваемость и продажи.',
    video: 'https://www.youtube.com/embed/ysz5S6PUM-U',
  },
  {
    title: 'Съёмка для артистов',
    category: 'Музыкальный контент / сниппеты',
    description:
      'Сниппеты и визуал, который усиливает трек, образ артиста и вовлечение аудитории.',
    video: 'https://www.youtube.com/embed/jNQXAC9IVRw',
  },
]

const packages = [
  {
    name: 'Start',
    price: 'от 15 000 ₽',
    points: ['1 съёмочный блок', '1–2 коротких ролика', 'Базовый монтаж', 'Подойдёт для первого теста'],
  },
  {
    name: 'Core',
    price: 'от 30 000 ₽',
    points: ['Полноценная съёмка', '3–5 роликов', 'Монтаж и цвет', 'Помощь с идеями и подачей'],
    featured: true,
  },
  {
    name: 'Signature',
    price: 'индивидуально',
    points: ['Съёмка под ключ', 'Креативная концепция', 'Сценарная упаковка', 'Контент под рекламу и личный бренд'],
  },
]

const services = [
  ['Коммерческая съёмка', 'Реклама, бренды, продукты и бизнес-задачи.'],
  ['Контент для креаторов', 'Reels и регулярный контент под рост, охваты и узнаваемость.'],
  ['Бизнес', 'Съёмка продукта, команды, процессов и атмосферы.'],
  ['Музыкальный контент', 'Сниппеты, визуал для артистов и музыкальных релизов.'],
]

const advantages = [
  ['Съёмка под ключ', 'Берём на себя идею, съёмку, монтаж и общую визуальную упаковку.'],
  ['Раскрываем личность', 'Помогаем показать характер бренда, артиста или проекта через контент.'],
  ['Опыт в музыке и коммерции', 'Умеем работать и с бизнес-задачами, и с визуалом под артистов.'],
  ['Контент под результат', 'Делаем не просто красиво, а понятно, живо и с задачей на итог.'],
]

function VideoCard({ project }) {
  return (
    <article className="card project-card">
      <div className="video-wrap">
        <iframe
          src={project.video}
          title={project.title}
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
          allowFullScreen
        />
      </div>

      <div className="card-body">
        <div className="eyebrow">{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}

function PackageCard({ item }) {
  return (
    <div className={`package-card ${item.featured ? 'featured' : ''}`}>
      <div className="package-name">{item.name}</div>
      <div className="package-price">{item.price}</div>
      <div className="package-points">
        {item.points.map((point) => (
          <div key={point} className="package-point">
            <span className="dot" />
            <span>{point}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="page-shell">
      <div className="page-glow" />
      <header className="site-header">
        <div className="container nav-row">
          <div className="brand">
            <div className="brand-mark">AYO</div>
            <div className="brand-copy">
              <div className="brand-top">VIDEO PRODUCTION</div>
              <div className="brand-bottom">Съёмка, монтаж, визуальная упаковка</div>
            </div>
          </div>

          <nav className="nav">
            <a href="#works">Работы</a>
            <a href="#services">Услуги</a>
            <a href="#packages">Пакеты</a>
            <a href="#contact">Контакты</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-badge">Портфолио видеопродакшна</div>

            <h1 className="hero-title">
              <span className="hero-title-main">AYO</span>
              <span className="hero-title-sub">
                Коммерческая съёмка, Reels и сниппеты для брендов и артистов
              </span>
            </h1>

            <p className="hero-text">
              Снимаем под ключ и помогаем раскрыть личность бренда, артиста или проекта.
              Делаем контент, который выделяет, объясняет и работает на результат.
            </p>

            <div className="hero-actions">
              <a
                href="https://t.me/ayosxme"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Написать в Telegram
              </a>
              <a href="#works" className="btn btn-secondary">
                Смотреть кейсы
              </a>
            </div>
          </div>
        </section>

        <section id="works" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="section-label">кейсы</div>
                <h2>Избранные работы</h2>
              </div>
              <p className="section-note">
                Сейчас первое видео уже заменено на Vimeo. Остальные можно позже поменять на ваши реальные ссылки.
              </p>
            </div>

            <div className="grid grid-3">
              {projects.map((project) => (
                <VideoCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-head solo">
              <div>
                <div className="section-label">что делаем</div>
                <h2>Под какие задачи подойдёт</h2>
              </div>
            </div>

            <div className="grid grid-4">
              {services.map(([title, text]) => (
                <div className="card simple-card" key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="section">
          <div className="container">
            <div className="section-head solo">
              <div>
                <div className="section-label">пакеты</div>
                <h2>Форматы работы</h2>
              </div>
            </div>

            <div className="grid grid-3">
              {packages.map((item) => (
                <PackageCard key={item.name} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="feature-box">
              <div className="feature-copy">
                <div className="section-label">почему мы</div>
                <h2>Не просто снимаем, а упаковываем под задачу</h2>
              </div>

              <div className="grid grid-2">
                {advantages.map(([title, text]) => (
                  <div className="card simple-card" key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-last">
          <div className="container">
            <div className="contact-box">
              <div className="contact-copy">
                <div className="section-label dark">контакты</div>
                <h2>Нужна съёмка под ваш проект?</h2>
                <p>
                  Напишите в Telegram. Обсудим задачу, формат и подберём оптимальный вариант
                  под ваш бренд, продукт, личный бренд или музыкальный релиз.
                </p>
              </div>

              <div className="contact-actions">
                <a
                  href="https://t.me/ayosxme"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-dark"
                >
                  Написать в Telegram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
