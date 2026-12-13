import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";

// ✏️ Change your message here
const MESSAGE = "I love you soo much more than anything sweetheart and i want to spend forever with you.";

const FLOATERS = 30;
const SPARKLES = 40;
const ORBITERS = 10;
const BURST_SIZE = 30;

const rand = (min, max) => min + Math.random() * (max - min);

export default function App() {
  const [typed, setTyped] = useState("");
  const [bursts, setBursts] = useState([]);

  // Typewriter: reveal the message one letter at a time
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTyped(MESSAGE.slice(0, i));
      if (i >= MESSAGE.length) clearInterval(timer);
    }, 70);
    return () => clearInterval(timer);
  }, []);

  // Random values created once so they don't change on re-render
  const floaters = useMemo(
    () =>
      Array.from({ length: FLOATERS }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        size: rand(14, 42),
        duration: rand(8, 18),
        delay: -rand(0, 18),
        sway: rand(20, 70),
        color: ["#ff4d6d", "#ff758f", "#ffb3c6", "#c9184a"][i % 4],
      })),
    [],
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: SPARKLES }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        top: rand(0, 100),
        size: rand(8, 20),
        duration: rand(1.5, 4),
        delay: -rand(0, 4),
      })),
    [],
  );

  // Shoot hearts outward from the centre
  const burst = useCallback(() => {
    const stamp = Date.now();
    const batch = Array.from({ length: BURST_SIZE }, (_, i) => {
      const angle = (i / BURST_SIZE) * Math.PI * 2 + rand(0, 0.4);
      const distance = rand(160, 380);
      return {
        id: `${stamp}-${i}`,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
        size: rand(12, 30),
      };
    });
    setBursts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setBursts((prev) =>
        prev.filter((b) => !batch.some((x) => x.id === b.id)),
      );
    }, 2000);
  }, []);

  // Automatic burst every 4 seconds (and one right at the start)
  useEffect(() => {
    const first = setTimeout(burst, 600);
    const loop = setInterval(burst, 4000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
    };
  }, [burst]);

  return (
    <main className="stage">
      {/* Twinkling stars */}
      <div className="layer" aria-hidden="true">
        {sparkles.map((s) => (
          <span
            key={s.id}
            className="sparkle"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              fontSize: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      {/* Hearts drifting upward */}
      <div className="layer" aria-hidden="true">
        {floaters.map((f) => (
          <span
            key={f.id}
            className="floater"
            style={{
              left: `${f.left}%`,
              fontSize: `${f.size}px`,
              color: f.color,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--sway": `${f.sway}px`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <section className="heart-wrap" onClick={burst}>
        {/* Rings spreading out from the heart */}
        <span className="ring" aria-hidden="true" />
        <span
          className="ring"
          aria-hidden="true"
          style={{ animationDelay: "1s" }}
        />
        <span
          className="ring"
          aria-hidden="true"
          style={{ animationDelay: "2s" }}
        />

        {/* Small hearts circling the big one */}
        <div className="orbit" aria-hidden="true">
          {Array.from({ length: ORBITERS }, (_, i) => (
            <span
              key={i}
              className="orbiter"
              style={{
                transform: `rotate(${(360 / ORBITERS) * i}deg) translateY(calc(var(--r) * -1))`,
              }}
            >
              ♥
            </span>
          ))}
        </div>

        {/* The big heart */}
        <svg
          className="heart"
          viewBox="0 0 32 29.6"
          role="img"
          aria-label="A glowing heart"
        >
          <defs>
            <linearGradient id="heartFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff758f" />
              <stop offset="100%" stopColor="#c9184a" />
            </linearGradient>
          </defs>
          <path
            fill="url(#heartFill)"
            d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"
          />
        </svg>

        <p className="message">
          {typed}
          <span className="cursor" aria-hidden="true">
            |
          </span>
        </p>

        {/* Burst hearts */}
        {bursts.map((b) => (
          <span
            key={b.id}
            className="burst"
            aria-hidden="true"
            style={{
              fontSize: `${b.size}px`,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
            }}
          >
            ♥
          </span>
        ))}
      </section>
    </main>
  );
}
