import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  const phrases = [
    "No",
    "Are you sure?",
    "Love please?",
    "Don't do this to me",
    "i'm gonna cry...",
    "You're breaking my heart",
    "Please reconsider",
    "I can't accept this",
    "Don't say that",
    "Wait... really?",
    "Give me another chance",
    "I’ll do anything",
    "Please don’t go",
    "I need you",
    "You mean everything to me",
    "This hurts too much",
    "I’m not ready for this",
    "Please stay",
    "Don’t leave me like this",
    "I’m begging you",
    "Think about us",
    "We can fix this",
    "I won’t give up on you",
    "Just one more chance",
    "Please...😭"
  ]

  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 24;

  function handleNoClicked() {
    setNoCount(noCount + 1);
  }

  function getNoButtonText() {
    return phrases [Math.min(noCount, phrases.length - 1)];
  }

  useEffect(() => {
    if (yesPressed) {
      const duration = Infinity;
      const interval = setInterval(() => {
        confetti({
          particleCount: 30,
          spread: 100,
          startVelocity: 30,
          origin: { x: Math.random(), y: Math.random() * 1 },
          shapes: [heartShape],
          colors: ['#ff4d6d', '#ff85a1', '#ff99c8'],
          scalar: 3,
          zIndex: -1,
        });
      }, 200);
      return () => clearInterval(interval);
    }
  }, [yesPressed]);

  const heartShape = confetti.shapeFromPath({
    path: 'M167 72c0-38-31-69-69-69-29 0-54 18-64 44C24 21-1 3-30 3c-38 0-69 31-69 69 0 75 136 146 136 146s136-71 136-146z',
    matrix: [0.03, 0, 0, 0.03, 0, 0]
  });

  return (
      <section className='container'>
        <div className="hearts-bg">
          {[...Array(30)].map((_, i) => (
            <span
              key={i}
              className="heart"
              style={{
                left: Math.random() * 100 + "%",
                animationDuration: 5 + Math.random() * 5 + "s",
                animationDelay: -Math.random() * 5 + "s"
              }}
            ></span>
          ))}
        </div>
        {yesPressed ? (
          <section className='afterYes'>
            <img alt='Bear Kissing' src='https://gifdb.com/images/high/teddy-bear-498-x-406-gif-7pvmzoq4u65eaqio.gif'/>
            <p className='text'>I understand that my actions may have caused inconvenience, disappointment, or frustration, and for that, I am truly sorry. 
              There is no excuse for what happened, but I want you to know that I take full responsibility. I regret not handling the situation better, 
              and I understand the impact it may have had on you. Moving forward, I am committed to learning from this experience and making sure it does not happen again. 
              I value our relationship and your trust, and I will do my best to rebuild and maintain it.
              Thank you for your understanding and patience. I genuinely appreciate it.</p>
          </section>
        ) : (
          <section className="question-section">
            <img alt='Bear with flowers' src='https://media1.tenor.com/images/1312fc095b30328c2264d1ce819a57c6/tenor.gif?itemid=13293263'/>
            <p className='question'>Forgive me love please? 😘</p>
            <div>
                <button 
                  className='yesButton' 
                  style={{fontSize: yesButtonSize}}
                  onClick={() => setYesPressed(true)}
                >
                  Yes
                </button>
                <button
                  onClick={handleNoClicked} 
                  className='noButton'
                >
                  {getNoButtonText()}
                </button>
            </div>
          </section>
        )}
      </section>
  )
}

export default App
