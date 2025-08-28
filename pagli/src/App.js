import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [poemVisible, setPoemVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  const poemLines = [
    "In the silence of the night, I whisper to the stars...",
    "Hoping they carry my apology to your gentle heart.",
    "Each petal that drifts is a prayer I send for you,",
    "Each lantern a promise — that I will listen, truly.",
    "If my words once faltered, let my sky speak now,",
    "Glowing with the care I could never frame before.",
    "Please forgive the silly mistakes, forgive my haste,",
    "For all I seek is your warmth, your smile, your grace.",
    " For You, I was, am, and will Always there ❤️ . . Please Maaf Kar Do Pagli 🥺 "
  ];

  const revealSurprise = () => {
    setPoemVisible(true);
    const poemDuration = poemLines.length * 3000 + 2000;
    setTimeout(() => setFooterVisible(true), poemDuration);

    const audio = document.getElementById("bg-music");
    audio.play().catch(() => {
      // Some browsers require user interaction; button click handles this
    });
  };

  const createStarField = () => {
    const starCount = 200;
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      star.classList.add("star");
      star.style.left = Math.random() * window.innerWidth + "px";
      star.style.top = Math.random() * window.innerHeight + "px";
      const size = Math.random() * 2 + 1;
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.animationDuration = 1 + Math.random() * 3 + "s";
      document.body.appendChild(star);
    }
  };

  const createShootingStar = () => {
    const star = document.createElement("div");
    star.classList.add("shooting-star");
    star.style.left = Math.random() * (window.innerWidth + 500) + "px";
    star.style.top = Math.random() * -300 + "px";
    star.style.height = 60 + Math.random() * 100 + "px";
    star.style.animationDuration = 1 + Math.random() * 1.5 + "s";
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 3000);
  };

  const createHeart = () => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "&#10084;";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-20px";
    heart.style.fontSize = 15 + Math.random() * 20 + "px";
    heart.style.animationDuration = 8 + Math.random() * 6 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 15000);
  };

  const createPetal = () => {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.top = "-20px";
    petal.style.animationDuration = 10 + Math.random() * 10 + "s";
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 20000);
  };

  useEffect(() => {
    createStarField();

    const shootingInterval = setInterval(() => {
      const count = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        setTimeout(createShootingStar, i * 300);
      }
    }, 1200);

    const heartInterval = setInterval(createHeart, 3000);
    const petalInterval = setInterval(createPetal, 2500);

    return () => {
      clearInterval(shootingInterval);
      clearInterval(heartInterval);
      clearInterval(petalInterval);
    };
  }, []);

  return (
    <div className="container">
      <audio id="bg-music" loop>
        <source src="Song.mp3" type="audio/mpeg" />
      </audio>

      <div className="title">I'm Deeply Sorry</div>

      <div className="button-container">
        <button className="surprise-btn" onClick={revealSurprise}>
          Reveal Surprise
        </button>
      </div>

      {poemVisible && (
        <div className="poem" id="poem">
          {poemLines.map((line, index) => (
            <span key={index} style={{ animationDelay: `${index * 3}s` }}>
              {line}
            </span>
          ))}
        </div>
      )}

      {footerVisible && (
        <div id="footerNote">
         
        </div>
      )}
    </div>
  );
}

export default App;
