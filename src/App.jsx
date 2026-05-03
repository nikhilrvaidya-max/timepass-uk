import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

function Icon({ name, size = 20, className = "" }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };

  const icons = {
    play: <svg {...commonProps}><polygon points="5 3 19 12 5 21 5 3" /></svg>,
    game: <svg {...commonProps}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="8" cy="12" r="1" /><circle cx="16" cy="12" r="1" /></svg>,
    arrow: <svg {...commonProps}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>,
    trophy: <svg {...commonProps}><path d="M8 21h8" /><path d="M12 17v4" /><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M5 5H3v2a4 4 0 0 0 4 4" /><path d="M19 5h2v2a4 4 0 0 1-4 4" /></svg>,
    spark: <svg {...commonProps}><path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" /></svg>,
  };

  return icons[name] || null;
}

function CartoonMascot() {
  return (
    <motion.svg initial={{ y: 0 }} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2.4 }} viewBox="0 0 260 220" className="mx-auto w-full max-w-sm drop-shadow-xl" role="img" aria-label="Funny cartoon game mascot">
      <circle cx="130" cy="110" r="86" fill="#fde68a" />
      <circle cx="98" cy="92" r="15" fill="#111827" />
      <circle cx="162" cy="92" r="15" fill="#111827" />
      <circle cx="103" cy="87" r="5" fill="white" />
      <circle cx="167" cy="87" r="5" fill="white" />
      <path d="M92 138 Q130 178 168 138" stroke="#111827" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="36" y="34" width="188" height="52" rx="26" fill="#a78bfa" />
      <text x="130" y="68" textAnchor="middle" fontSize="25" fontWeight="900" fill="white">TIMEPASS.UK</text>
      <circle cx="48" cy="155" r="23" fill="#60a5fa" />
      <circle cx="212" cy="155" r="23" fill="#fb7185" />
      <path d="M52 153h-8M48 149v8" stroke="white" strokeWidth="5" strokeLinecap="round" />
      <circle cx="207" cy="150" r="4" fill="white" />
      <circle cx="217" cy="160" r="4" fill="white" />
    </motion.svg>
  );
}

function MiniCartoon({ emoji = "🎮" }) {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 text-4xl shadow-inner ring-4 ring-white">
      {emoji}
    </div>
  );
}

function getGames() {
  return [
    { id: "quiz", title: "Quick Quiz", desc: "Answer fun questions and score points.", emoji: "🧠" },
    { id: "memory", title: "Memory Match", desc: "Match all emoji pairs.", emoji: "🃏" },
    { id: "reaction", title: "Reaction Speed", desc: "Tap when the box turns green.", emoji: "⚡" },
    { id: "clicker", title: "Cookie Clicker", desc: "Click as fast as you can in 10 seconds.", emoji: "🍪" },
    { id: "guess", title: "Number Guess", desc: "Guess the secret number between 1 and 20.", emoji: "🔢" },
  ];
}

const quizQuestions = [
  { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: "Mars" },
  { question: "How many days are there in a leap year?", options: ["365", "366", "364", "360"], answer: "366" },
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Link", "Home Tool Markup List", "Hyperlink Text Main Language"], answer: "Hyper Text Markup Language" },
  { question: "Which animal is famous for being very slow?", options: ["Cheetah", "Sloth", "Horse", "Rabbit"], answer: "Sloth" },
];

function ScoreBadge({ totalScore }) {
  return (
    <div className="rounded-3xl bg-white/90 p-5 shadow-lg ring-1 ring-black/5">
      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Total Score</p>
      <p className="mt-1 flex items-center gap-2 text-4xl font-black text-purple-700"><Icon name="trophy" /> {totalScore}</p>
      <p className="mt-1 text-sm text-slate-500">Earn points by playing games.</p>
    </div>
  );
}

function QuickQuiz({ addScore }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [awarded, setAwarded] = useState(false);
  const current = quizQuestions[index];

  function answer(option) {
    const newScore = option === current.answer ? score + 10 : score;
    if (option === current.answer) setScore(newScore);
    if (index + 1 < quizQuestions.length) setIndex((value) => value + 1);
    else {
      setFinished(true);
      if (!awarded) {
        addScore(newScore);
        setAwarded(true);
      }
    }
  }

  function restart() {
    setIndex(0);
    setScore(0);
    setFinished(false);
    setAwarded(false);
  }

  if (finished) {
    return (
      <GameBox title="Quick Quiz" emoji="🧠">
        <p className="text-2xl font-black">Quiz score: {score}</p>
        <p className="mt-2 text-slate-600">Correct answers give 10 points each.</p>
        <button onClick={restart} className="mt-4 rounded-xl bg-purple-700 px-4 py-2 font-bold text-white">Play again</button>
      </GameBox>
    );
  }

  return (
    <GameBox title="Quick Quiz" emoji="🧠">
      <p className="font-semibold">Question {index + 1} of {quizQuestions.length} · Score {score}</p>
      <p className="mt-3 text-lg font-semibold">{current.question}</p>
      <div className="mt-5 grid gap-3">
        {current.options.map((option) => (
          <button key={option} onClick={() => answer(option)} className="rounded-2xl border-2 border-purple-100 bg-white px-4 py-3 text-left font-semibold hover:bg-purple-50">
            {option}
          </button>
        ))}
      </div>
    </GameBox>
  );
}

function MemoryMatch({ addScore }) {
  const emojis = useMemo(() => ["🎮", "🎲", "⚽", "🚀", "🎯", "🍕"], []);
  const [cards, setCards] = useState([]);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [awarded, setAwarded] = useState(false);

  function shuffleCards() {
    const doubled = [...emojis, ...emojis].map((emoji, index) => ({ id: `${emoji}-${index}`, emoji })).sort(() => Math.random() - 0.5);
    setCards(doubled);
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setAwarded(false);
  }

  useEffect(() => { shuffleCards(); }, []);

  useEffect(() => {
    if (open.length !== 2) return;
    const [first, second] = open;
    setMoves((value) => value + 1);
    if (first.emoji === second.emoji) {
      setMatched((items) => [...items, first.id, second.id]);
      setOpen([]);
    } else {
      const timer = setTimeout(() => setOpen([]), 700);
      return () => clearTimeout(timer);
    }
  }, [open]);

  function clickCard(card) {
    if (open.length === 2 || open.some((item) => item.id === card.id) || matched.includes(card.id)) return;
    setOpen((items) => [...items, card]);
  }

  const won = matched.length === cards.length && cards.length > 0;
  const gameScore = won ? Math.max(20, 100 - moves * 5) : 0;

  useEffect(() => {
    if (won && !awarded) {
      addScore(gameScore);
      setAwarded(true);
    }
  }, [won, awarded, gameScore, addScore]);

  return (
    <GameBox title="Memory Match" emoji="🃏">
      <div className="flex items-center justify-between gap-4">
        <p>Moves: <span className="font-black">{moves}</span></p>
        <button onClick={shuffleCards} className="rounded-xl bg-purple-700 px-4 py-2 font-bold text-white">Restart</button>
      </div>
      {won && <p className="mt-3 rounded-xl bg-green-100 p-3 font-bold text-green-800">You matched all cards! +{gameScore} points</p>}
      <div className="mt-5 grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const visible = open.some((item) => item.id === card.id) || matched.includes(card.id);
          return (
            <button key={card.id} onClick={() => clickCard(card)} className="aspect-square rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 text-3xl text-white shadow-lg hover:scale-105 transition">
              {visible ? card.emoji : "❓"}
            </button>
          );
        })}
      </div>
    </GameBox>
  );
}

function ReactionSpeed({ addScore }) {
  const [status, setStatus] = useState("idle");
  const [startTime, setStartTime] = useState(null);
  const [result, setResult] = useState(null);
  const [timerId, setTimerId] = useState(null);

  function start() {
    if (timerId) clearTimeout(timerId);
    setStatus("waiting");
    setResult(null);
    const delay = 1200 + Math.random() * 2500;
    const id = setTimeout(() => {
      setStatus("go");
      setStartTime(Date.now());
    }, delay);
    setTimerId(id);
  }

  function clickBox() {
    if (status === "waiting") {
      if (timerId) clearTimeout(timerId);
      setStatus("idle");
      setResult("Too early! 0 points");
      return;
    }
    if (status === "go") {
      const time = Date.now() - startTime;
      const points = Math.max(5, 100 - Math.floor(time / 10));
      addScore(points);
      setResult(`${time} ms · +${points} points`);
      setStatus("idle");
    }
  }

  return (
    <GameBox title="Reaction Speed" emoji="⚡">
      <p className="text-slate-600">Press start, then tap the box when it turns green.</p>
      <button onClick={start} className="mt-4 rounded-xl bg-purple-700 px-4 py-2 font-bold text-white">Start</button>
      <button onClick={clickBox} className={`mt-5 flex h-40 w-full items-center justify-center rounded-3xl text-2xl font-black shadow-inner ${status === "go" ? "bg-green-400 text-green-950" : "bg-red-100 text-red-900"}`}>
        {status === "go" ? "TAP NOW!" : status === "waiting" ? "Wait for green..." : "Ready?"}
      </button>
      {result && <p className="mt-4 text-2xl font-black">Result: {result}</p>}
    </GameBox>
  );
}

function CookieClicker({ addScore }) {
  const [clicks, setClicks] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [running, setRunning] = useState(false);
  const [awarded, setAwarded] = useState(false);

  function start() {
    setClicks(0);
    setTimeLeft(10);
    setRunning(true);
    setAwarded(false);
  }

  useEffect(() => {
    if (!running || timeLeft <= 0) return;
    const id = setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft]);

  useEffect(() => {
    if (running && timeLeft === 0 && !awarded) {
      setRunning(false);
      addScore(clicks);
      setAwarded(true);
    }
  }, [running, timeLeft, awarded, clicks, addScore]);

  return (
    <GameBox title="Cookie Clicker" emoji="🍪">
      <p className="font-semibold">Time: {timeLeft}s · Clicks: {clicks}</p>
      <button onClick={start} className="mt-4 rounded-xl bg-purple-700 px-4 py-2 font-bold text-white">Start 10 seconds</button>
      <button disabled={!running} onClick={() => setClicks((value) => value + 1)} className="mt-5 flex h-44 w-full items-center justify-center rounded-3xl bg-yellow-100 text-7xl shadow-inner disabled:opacity-60">
        🍪
      </button>
      {!running && awarded && <p className="mt-4 font-black text-green-700">Nice! +{clicks} points</p>}
    </GameBox>
  );
}

function NumberGuess({ addScore }) {
  const [secret, setSecret] = useState(() => Math.ceil(Math.random() * 20));
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("Guess a number between 1 and 20.");
  const [attempts, setAttempts] = useState(0);
  const [won, setWon] = useState(false);

  function restart() {
    setSecret(Math.ceil(Math.random() * 20));
    setGuess("");
    setMessage("Guess a number between 1 and 20.");
    setAttempts(0);
    setWon(false);
  }

  function submit() {
    const num = Number(guess);
    if (!num || num < 1 || num > 20) {
      setMessage("Enter a valid number from 1 to 20.");
      return;
    }
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (num === secret) {
      const points = Math.max(10, 60 - nextAttempts * 10);
      addScore(points);
      setWon(true);
      setMessage(`Correct! You got +${points} points.`);
    } else if (num < secret) setMessage("Too low! Try higher.");
    else setMessage("Too high! Try lower.");
  }

  return (
    <GameBox title="Number Guess" emoji="🔢">
      <p className="text-slate-600">{message}</p>
      <div className="mt-4 flex gap-3">
        <input disabled={won} value={guess} onChange={(e) => setGuess(e.target.value)} type="number" min="1" max="20" className="w-full rounded-xl border-2 border-purple-100 px-4 py-3 text-lg font-bold" placeholder="Your guess" />
        <button disabled={won} onClick={submit} className="rounded-xl bg-purple-700 px-5 py-3 font-bold text-white disabled:opacity-60">Guess</button>
      </div>
      <p className="mt-3 font-semibold">Attempts: {attempts}</p>
      {won && <button onClick={restart} className="mt-4 rounded-xl bg-black px-4 py-2 font-bold text-white">New number</button>}
    </GameBox>
  );
}

function GameBox({ title, emoji, children }) {
  return (
    <motion.div whileHover={{ y: -4 }} className="rounded-[2rem] border-4 border-white bg-white/90 p-6 shadow-xl ring-1 ring-black/5">
      <div className="flex items-center gap-4">
        <MiniCartoon emoji={emoji} />
        <h3 className="text-2xl font-black">{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </motion.div>
  );
}

function runSelfTests() {
  const games = getGames();
  console.assert(games.length === 5, "Expected exactly 5 games");
  console.assert(games.every((game) => game.id && game.title && game.desc && game.emoji), "Each game needs id, title, desc and emoji");
  console.assert(quizQuestions.length >= 4, "Quiz should have at least 4 questions");
  console.assert(quizQuestions.every((q) => q.options.includes(q.answer)), "Each quiz answer must exist in options");
}

runSelfTests();

export default function Website() {
  const games = getGames();
  const [totalScore, setTotalScore] = useState(0);
  const addScore = (points) => setTotalScore((value) => value + Math.max(0, Number(points) || 0));

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-sky-100 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-2xl font-black text-purple-800">Timepass.uk</div>
          <div className="hidden gap-6 font-bold md:flex">
            <a href="#games" className="hover:text-purple-700">Games</a>
            <a href="#play" className="hover:text-purple-700">Play Now</a>
            <a href="#about" className="hover:text-purple-700">About</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-5xl font-black tracking-tight md:text-7xl">
              Free Online Games 🎮
            </motion.h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-700">
              A funny, simple site for quick timepass. Play free mini-games online, collect points, and beat your own score.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="#play" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-purple-700 px-6 py-3 font-black text-white shadow-lg hover:bg-purple-800">
                Start Playing <Icon name="arrow" />
              </a>
              <ScoreBadge totalScore={totalScore} />
            </div>
          </div>
          <CartoonMascot />
        </section>

        <section id="games" className="mx-auto max-w-6xl px-6 py-10">
          <h2 className="text-4xl font-black">Popular Games</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-5">
            {games.map((game) => (
              <motion.a whileHover={{ scale: 1.04, rotate: -1 }} href={`#${game.id}`} key={game.id} className="rounded-[2rem] bg-white/90 p-5 text-center shadow-xl ring-1 ring-black/5">
                <MiniCartoon emoji={game.emoji} />
                <h3 className="mt-4 text-lg font-black">{game.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{game.desc}</p>
              </motion.a>
            ))}
          </div>
        </section>

        <section id="play" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Icon name="trophy" size={32} className="text-purple-800" />
              <h2 className="text-4xl font-black">Play Now</h2>
            </div>
            <ScoreBadge totalScore={totalScore} />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div id="quiz"><QuickQuiz addScore={addScore} /></div>
            <div id="memory"><MemoryMatch addScore={addScore} /></div>
            <div id="reaction"><ReactionSpeed addScore={addScore} /></div>
            <div id="clicker"><CookieClicker addScore={addScore} /></div>
            <div id="guess" className="md:col-span-2"><NumberGuess addScore={addScore} /></div>
          </div>
        </section>

        <section id="about" className="bg-white/70 py-16 text-center backdrop-blur">
          <h2 className="text-4xl font-black">About Timepass.uk</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-700">
            Timepass.uk is a simple fun website for free games, online activities, and quick entertainment. Perfect when you have a few minutes to relax.
          </p>
        </section>
      </main>

      <footer className="py-6 text-center text-sm font-semibold text-slate-600">
        © 2026 Timepass.uk — Free games for everyone
      </footer>
    </div>
  );
}
