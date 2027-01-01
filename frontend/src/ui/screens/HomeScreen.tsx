import { useEffect, useState } from "react";

type HomePanel = "intro" | "archive" | "profile" | "settings" | null;

const panelContent: Record<Exclude<HomePanel, null>, { title: string; description: string }> = {
  intro: {
    title: "ماجراجویی آغاز می‌شود",
    description:
      "تو به ویرانه‌های آرمان قدم گذاشته‌ای. صدای AVA هنوز در میان سنگ‌های فراموش‌شده شنیده می‌شود. در نسخه بعدی، این دکمه تو را به نقشه جهان خواهد برد.",
  },
  archive: {
    title: "آرشیو خاطرات",
    description:
      "خاطرات تمدن آرمان پس از کشف و جمع‌آوری در این بخش نگهداری می‌شوند. هنوز هیچ خاطره‌ای ثبت نشده است.",
  },
  profile: {
    title: "پروفایل کاوشگر",
    description:
      "این بخش برای نمایش سطح، دستاوردها و مسیر پیشرفت کاوشگر در نظر گرفته شده است. اطلاعات فعلاً نمایشی هستند.",
  },
  settings: {
    title: "تنظیمات بازی",
    description:
      "تنظیمات صدا، جلوه‌های حرکتی و شیوه نمایش در این بخش قرار می‌گیرند. گزینه‌های تنظیمات در مرحله بعدی توسعه اضافه می‌شوند.",
  },
};

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M20 3.5 34 11.6v16.8L20 36.5 6 28.4V11.6L20 3.5Z" />
        <path d="M20 10.2 28.2 15v10L20 29.8 11.8 25V15L20 10.2Z" />
        <path d="M20 15.2v9.6M15.9 17.6l8.2 4.8M24.1 17.6l-8.2 4.8" />
      </svg>
    </span>
  );
}

export interface HomeScreenProps {\n  /** App-level navigation callback supplied by the app owner. */\n  onStartAdventure?: () => void;\n}\n\nexport function HomeScreen({ onStartAdventure }: HomeScreenProps = {}) {
  const [activePanel, setActivePanel] = useState<HomePanel>(null);

  useEffect(() => {
    if (!activePanel) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePanel(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePanel]);

  const closePanel = () => setActivePanel(null);

  return (
    <div className="home-page" dir="rtl">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="topbar">
        <a className="brand" href="#home" aria-label="آخرین ذهن، صفحه اصلی">
          <BrandMark />
          <span className="brand-copy">
            <strong>آخرین ذهن</strong>
            <small>THE LAST MIND</small>
          </span>
        </a>

        <nav className="topbar-nav" aria-label="دسترسی سریع">
          <button type="button" className="nav-link" onClick={() => setActivePanel("archive")}>
            آرشیو خاطرات
          </button>
          <button type="button" className="nav-link" onClick={() => setActivePanel("settings")}>
            راهنما و تنظیمات
          </button>
        </nav>

        <button
          type="button"
          className="profile-button"
          onClick={() => setActivePanel("profile")}
          aria-label="نمایش پروفایل کاوشگر"
        >
          <span className="profile-button-icon">ا</span>
          <span>کاوشگر</span>
          <span className="profile-chevron" aria-hidden="true">⌄</span>
        </button>
      </header>

      <main id="home" className="home-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              ماجراجویی در تمدن فراموش‌شده آرمان
            </p>

            <h1 id="hero-title">
              حقیقت، پشت
              <br />
              <span>هفت هسته پنهان است.</span>
            </h1>

            <p className="hero-description">
              به جهانی قدم بگذار که خاطراتش خاموش شده‌اند. معماها را حل کن،
              هسته‌های هوشمند را بازیاب و راز فراموشی را کشف کن.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="button-primary"
                onClick={() => (onStartAdventure ? onStartAdventure() : setActivePanel("intro"))}
              >
                <span>شروع ماجراجویی</span>
                <span className="button-arrow" aria-hidden="true">←</span>
              </button>

              <button type="button" className="button-secondary" disabled>
                ادامه مسیر
                <span className="lock-symbol" aria-hidden="true">⌑</span>
              </button>
            </div>

            <p className="hero-footnote">
              <span className="pulse-dot" />
              سفرت از دره منطق آغاز می‌شود
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="art-stars art-stars-back" />
            <div className="art-orbit orbit-outer" />
            <div className="art-orbit orbit-middle" />
            <div className="art-orbit orbit-inner" />
            <div className="art-sun" />
            <div className="art-pedestal">
              <div className="pedestal-top" />
              <div className="pedestal-body">
                <span className="pedestal-glyph">✧</span>
              </div>
              <div className="pedestal-base" />
            </div>
            <div className="art-ground" />
            <span className="art-caption caption-top">هسته نخست</span>
            <span className="art-caption caption-bottom">آرمان · یادگار فراموش‌شده</span>
          </div>
        </section>

        <section className="player-overview" aria-label="وضعیت نمایشی بازیکن">
          <div className="player-identity">
            <div className="player-avatar" aria-hidden="true">ا</div>
            <div>
              <span className="section-kicker">خوش آمدی، کاوشگر</span>
              <strong>مسافر تازه‌وارد</strong>
            </div>
          </div>

          <div className="player-level">
            <div className="level-heading">
              <span>سطح ۱</span>
              <span>۰ / ۱۰۰ XP</span>
            </div>
            <div className="level-track" role="progressbar" aria-label="پیشرفت تجربه" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100}>
              <span />
            </div>
          </div>

          <div className="resource-list">
            <div className="resource-item">
              <span className="resource-icon coin-icon" aria-hidden="true">◈</span>
              <span><small>سکه</small><strong>۰</strong></span>
            </div>
            <div className="resource-item">
              <span className="resource-icon crystal-icon" aria-hidden="true">✧</span>
              <span><small>کریستال</small><strong>۰</strong></span>
            </div>
          </div>
          <span className="demo-label">نمایش آزمایشی</span>
        </section>

        <section className="below-hero" aria-label="اطلاعات ماجراجویی">
          <article className="destination-card">
            <div className="destination-icon" aria-hidden="true">⌁</div>
            <div className="destination-copy">
              <span className="section-kicker">مقصد نخست</span>
              <h2>دره منطق</h2>
              <p>جایی که هر نشانه، رازی در دل خود دارد.</p>
            </div>
            <span className="destination-index">01</span>
          </article>

          <article className="archive-card">
            <div className="archive-card-icon" aria-hidden="true">✧</div>
            <div>
              <span className="section-kicker">رازهای پراکنده</span>
              <h2>خاطرات آرمان را پیدا کن</h2>
              <p>تکه‌هایی از گذشته، در مسیر تو پنهان شده‌اند.</p>
            </div>
            <button type="button" className="text-button" onClick={() => setActivePanel("archive")}>
              مشاهده آرشیو <span aria-hidden="true">←</span>
            </button>
          </article>
        </section>

        <footer className="home-footer">
          <span>THE LAST MIND</span>
          <span>بازگرداندن دانش، با نیروی اندیشه</span>
        </footer>
      </main>

      {activePanel && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePanel();
          }}
        >
          <section
            className="info-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button type="button" className="modal-close" onClick={closePanel} aria-label="بستن پنجره">
              ×
            </button>
            <span className="modal-mark" aria-hidden="true"><BrandMark /></span>
            <p className="section-kicker">THE LAST MIND</p>
            <h2 id="modal-title">{panelContent[activePanel].title}</h2>
            <p>{panelContent[activePanel].description}</p>
            <button type="button" className="button-primary modal-action" onClick={closePanel}>
              متوجه شدم
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
