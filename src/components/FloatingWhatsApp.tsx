function FloatingWhatsApp() {
  return (
    <div
      className="floating-socials"
      aria-label="Hızlı iletişim bağlantıları"
    >
      <a
        className="floating-social-button floating-instagram"
        href="https://www.instagram.com/dyt.rabiasenaaktas/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram hesabını aç"
        title="Instagram"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <circle cx="17.4" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      </a>

      <a
        className="floating-social-button floating-whatsapp-icon"
        href="https://wa.me/905454476869"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp üzerinden iletişime geç"
        title="WhatsApp’tan iletişime geç"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7A8.5 8.5 0 1 1 20.5 11.7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M8.2 7.8c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.8c-.2.2-.1.4 0 .6.8 1.4 1.9 2.5 3.4 3.2.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.6 0 .5-.2 1.4-.8 1.9-.6.5-1.4.8-2.4.6-1.3-.3-3.5-1.1-5.4-3-1.6-1.6-2.7-3.7-2.9-5-.2-.8.1-1.4.5-1.8.3-.4.8-.7 1.3-.7Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  )
}

export default FloatingWhatsApp