// Updated Book.jsx with motivational quotes + nickname unlock + music autoplay
import React, { useState, useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import confetti from "canvas-confetti";
import birthdayMusic from "../assets/happy_birthday_Song.mp3";

function Book() {
  const [isMobile, setIsMobile] = useState(false);
  const [nickname, setNickname] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const audioRef = useRef(null);
  const bookRef = useRef(null);

  // Load music
  useEffect(() => {
    const audio = new Audio(birthdayMusic);
    audio.loop = true;
    audioRef.current = audio;
  }, []);

  // Mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const emojiToImage = (emoji) => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;

    const ctx = canvas.getContext("2d");
    ctx.font = "48px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(emoji, 32, 32);

    return canvas;
  };

  const emojiAura = () => {
    const emojis = ["😊", "🌟", "🌹", "✨", "❤️"];

    const burst = () => {
      const emojiCanvas = emojiToImage(
        emojis[Math.floor(Math.random() * emojis.length)]
      );

      confetti({
        particleCount: 50,
        spread: 60,
        startVelocity: 15,
        ticks: 200,
        scalar: Math.random() * 0.1 + 1,
        shapes: ["image"],
        shapeOptions: {
          image: {
            src: emojiCanvas.toDataURL(),
            width: 40,
            height: 40,
          },
        },
        origin: {
          x: Math.random() * 0.4 + 0.2,
          y: Math.random() * 0.1 + 0.3,
        },
      });
    };

    for (let i = 0; i < 8; i++) {
      setTimeout(burst, i * 150);
    }
  };

  const handlePageFlip = (e) => {
    const pageIndex = e.data;

    if (pageIndex === 1) {
      audioRef.current.play().catch(() => {});

      document.getElementById("birthdayBanner")?.classList.add("show");

      emojiAura();

      confetti({
        particleCount: 200,
        spread: 120,
        startVelocity: 35,
        origin: { y: 0.8 },
        colors: ["#ff0000", "#00ff00", "#0000ff", "#ffcc00", "#ff00ff"],
        scalar: 1.2,
      });
    }
  };

  const motivationPages = [
    "✨ Happy Birthday 🌟 Turn the page and check it out…",
    "🌈 Every day is a new chance to grow. Keep moving forward. 💪",
    "🌸 Keep going. Your best chapter hasn’t even started yet. 📖💫",
    "🌻 Be patient with yourself. Beautiful things take time. ⏳",
    "🔥 Your dreams are valid, and your future is bright. 🌟",
    "🌙 Not every step is easy… but every step makes you stronger. 💛",
    "💖 Change is scary, but so is staying the same. Choose growth. 🌱",
    "🌟 likhna bahot khuch he but words can never be suffieceint So aage page par chale ja.😆",
    "Next Page is the last page of this book and I am writing this here beacuse next page me jagah khatam hogayi 😆,Enjoy your life as much as possible in the upcoming years. ✨",
    "I don't know you reach to this page or not but if you are here each page in this book is just a filler, Just want to say Happy Birthday and find this idea interesting.So I made this Happy Birthday and Keep Smiling Bye 'From Writer'",
  ];

  const unlockBook = () => {
    if (nickname.trim().length < 1) return;

    setUnlocked(true);

    // Open the book automatically after unlock
    setTimeout(() => {
      bookRef.current.pageFlip().flipNext();
    }, 500);
  };

  return (
    <>
      <div className="rainbow-banner" id="birthdayBanner">
        <h1 className="birthday-text">🎉 HAPPY BIRTHDAY 🎉</h1>
      </div>

      <div className="book-appear-wrapper">
        <div
          style={{
            width: isMobile ? "92vw" : "370px",
            height: isMobile ? "70vh" : "500px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <HTMLFlipBook
            ref={bookRef}
            width={isMobile ? window.innerWidth * 0.8 : 370}
            height={isMobile ? window.innerHeight * 0.7 : 500}
            maxShadowOpacity={0.5}
            drawShadow={true}
            showCover={true}
            size="fixed"
            flippingTime={2000}
            onFlip={handlePageFlip}
            className={isMobile ? "mobile-book" : ""}
            disableFlip={!unlocked} // 🔒 prevents flipping until nickname entered
          >
            {/* Cover Page */}
            <div className="page" style={{ background: "transparent" }}>
              <div className="page-content cover mystic-cover">
                <h1 className="cover-title">Birthday Magic Book</h1>

                {/* Nickname Input Field */}
                {!unlocked && (
                  <div className="unlock-box">
                    {/* <input
                      type="text"
                      placeholder="Enter Your Nickname..."
                      className="nickname-input"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                    /> */}
                    <button className="unlock-btn" onClick={unlockBook}>
                      Open Book ✨
                    </button>
                  </div>
                )}

                {unlocked && (
                  <p className="welcome-note">Welcome, {nickname} 💖</p>
                )}
              </div>
            </div>

            {/* All Motivational Pages */}
{motivationPages.map((line, index) => (
  <div className="page" key={index}>
    <div className="page-content motivational-page">
<p className="chapter-title">
        {index + 1 === motivationPages.length
          ? "Final Chapter"
          : `Chapter ${index + 1}`}
      </p>
      {/* Show music note only on FIRST PAGE (index 0) */}
      {index === 0 && (
        <p className="music-note-top">
          If the birthday music doesn't play, please refresh 😆
        </p>
      )}

      <p className="motivation-text">{line}</p>
    </div>
  </div>
))}

          </HTMLFlipBook>
        </div>
      </div>
    </>
  );
}

export default Book;
