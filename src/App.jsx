import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
const introMessage =
    "Hello Honey, its me Nico. If you are here, it means you want to know why I really love you. I hope after this I can convince you and give you assurance   ❤️";

  const reasons = [
    "Because your smile makes my day better.",
    "Because you make ordinary moments feel special.",
    "Because I love the way you laugh.",
    "Because talking to you never feels boring.",
    "Because you make me feel calm.",
    "Because you are kind to people around you.",
    "Because you have a beautiful heart.",
    "Because your voice is comforting to hear.",
    "Because you always stay true to yourself.",
    "Because you make me want to be a better person.",
    "Because your presence makes everything brighter.",
    "Because I admire your strength.",
    "Because you care deeply about the people you love.",
    "Because you are thoughtful in little ways.",
    "Because your eyes are so hypnotizing.",
    "Because you are unforgettable to me.",
    "Because you make me smile without trying.",
    "Because you understand me in ways others don’t.",
    "Because you make me excited to talk to you.",
    "Because you are genuinely beautiful inside and out.",
    "Because your energy is contagious.",
    "Because we complement each other´s ideals.",
    "Because even your flaws make you more real and lovable.",
    "Because you inspire me.",
    "Because you make silence feel comfortable.",
    "Because you notice small details.",
    "Because your happiness matters to me.",
    "Because you make hard days easier.",
    "Because your screams of crazy makes me feel you are cute.",
    "Because your personality stands out.",
    "Because you have a caring soul.",
    "Because you change and makes me trust.",
    "Because I love hearing your opinions.",
    "Because you make life feel less lonely.",
    "Because you are naturally lovable.",
    "Because you are already faithfull to me.",
    "Because your confidence is attractive.",
    "Because God put me on your life on inesperate way.",
    "Because you make me feel appreciated.",
    "Because you always makes a time for talk with me.",
    "Because you bring peace into my life (even if we fight hard sometimes).",
    "Because I love the way you express yourself.",
    "Because your smile can change my mood instantly.",
    "Because you make me look forward to tomorrow.",
    "Because you are unique in every way.",
    "Because you have my ring and you give me a ring.",
    "Because your kindness is rare.",
    "Because you are amazing in ways words can’t fully describe.",
    "Because you deserve to be loved deeply.",
    "Because you are beautiful without even trying.",
    "Because you are my pilipina girlplen.",
    "Because I can see my future with you.",
    "Because you make me feel lucky.",
    "Because I admire your mind.",
    "Because I know you will do everything for me.",
    "Because your happiness makes me happy too.",
    "Because I can be myself around you.",
    "Because your voice stays in my head after we talk.",
    "Because your hair its amazing.",
    "Because your existence genuinely matters to me.",
    "Because you have a warm soul.",
    "Because you make me feel understood.",
    "Because your beauty goes beyond appearance.",
    "Because loving you feels natural.",
    "Because I love how real you are.",
    "Because your heart is precious.",
    "Because you are everything i ever dreamed about.",
    "Because you are a family oriented woman.",
    "Because I admire your determination.",
    "Because your smile is one of my favorite things.",
    "Because you make my world feel brighter.",
    "Because your personality is beautiful.",
    "Because something called you to message me again.",
    "Because I never get tired of you.",
    "Because you make little things meaningful.",
    "Because you are giving me the chance to be on your life.",
    "Because you make me feel important.",
    "Because I admire your way of thinking.",
    "Because you are more special than you realize.",
    "Because you bring warmth to my day.",
    "Because you want a future with me.",
    "Because you make me feel safe emotionally (even if sometimes im crazy).",
    "Because you are unforgettable.",
    "Because your imperfections make you even more beautiful.",
    "Because you make me genuinely happy.",
    "Because your heart shines through your actions.",
    "Because you make me feel connected to you.",
    "Because your affection means a lot to me.",
    "Because you make every conversation worth having.",
    "Because you have a beautiful soul.",
    "Because you make me want to stay close to you.",
    "Because your existence makes life better.",
    "Because I admire your kindness and patience.",
    "Because you make me feel emotions I can’t explain.",
    "Because you are one of a kind.",
    "Because I cherish every moment with you.",
    "Because you make my heart feel full.",
    "Because the love we feel, Will be the most hard we ever feeled we started loving each other from distance, no physicaly.",
    "Because i have the lucky chance to love you without even touching your skin.",
    "Because You are You and there are no one else like You.",
    "So my beautiful pilipina girlplen, Glyde Molato Paglinawan, i hope this makes you enough trust on you to make you stay forever",
    "To make you Feel my love, my effort, my soul and my assurance",
    "There will be no one else than you on my life, now and never.",
    "I love you more than you can even realize"
  ];

  const [currentIndex, setCurrentIndex] = useState(-1);

  const nextReason = () => {

    if (currentIndex >= reasons.length - 1) {
      setCurrentIndex(-1);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="app">

      <div className="card">

        <h1>100 Reasons Why I Love You ❤️</h1>

        <p className="text">
          {currentIndex === -1
            ? introMessage
            : reasons[currentIndex]}
        </p>

        <button onClick={nextReason}>
          Next
        </button>

        <p className="counter">
          {currentIndex === -1
            ? "Introduction"
            : `Reason ${currentIndex + 1} of ${reasons.length}`}
        </p>

      </div>

    </div>
  );
}


export default App
