function Hero() {
  return (
    <div
      style={{
        width: "90%",
        height: "calc(100vh - 90px)",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "40px",
      }}
    >
      {/* LEFT */}
      <div style={{ flex: 1 }}>
        <h1
          style={{
            color: "#fff",
            fontSize: "3rem",
            fontWeight: "800",
            marginBottom: "10px",
            textShadow: "0 0 15px rgba(255,0,0,.5)",
          }}
        >
          Contact Us
        </h1>

        <p
          style={{
            color: "#fff",
            fontSize: "0.9rem",
            lineHeight: "1.5",
            maxWidth: "500px",
            marginBottom: "15px",
          }}
        >
          Let's Connect: We're here to help, and we'd love to hear from you.
          Whether you have a question, comment, or just want to chat, you can
          reach out through the contact form below.
        </p>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "15px",
          }}
        >
          <button
            className="btn"
            style={{
              background: "orange",
              color: "#000",
              fontWeight: "700",
              padding: "10px 16px",
            }}
          >
            💬 VIA SUPPORT CHAT
          </button>

          <button
            className="btn"
            style={{
              background: "orange",
              color: "#000",
              fontWeight: "700",
              padding: "10px 16px",
            }}
          >
            📞 VIA CALL
          </button>
        </div>

        <div style={{ maxWidth: "500px" }}>
          <div className="mb-2">
            <label className="form-label text-white fw-bold">
              Name
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              style={{ height: "42px" }}
            />
          </div>

          <div className="mb-2">
            <label className="form-label text-white fw-bold">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              style={{ height: "42px" }}
            />
          </div>

          <div className="mb-2">
            <label className="form-label text-white fw-bold">
              Message
            </label>
            <textarea
              rows="3"
              className="form-control"
              placeholder="Write your message..."
            />
          </div>

          <button
            className="btn w-100"
            style={{
              background: "orange",
              color: "#000",
              fontWeight: "700",
              padding: "10px",
            }}
          >
            Send Message
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <img
          src="/images/contact.svg"
          alt="Contact"
          style={{
            width: "100%",
            maxWidth: "320px",
            height: "auto",
          }}
        />
      </div>
    </div>
  );
}

export default Hero;