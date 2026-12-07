import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useScrollReveal';

const Typewriter = ({
  texts = ['Full-Stack Developer', 'Problem Solver', 'System Architect', 'Automation Enthusiast'],
  typeSpeed = 60,
  deleteSpeed = 30,
  pauseDuration = 2000,
  loop = true,
  className = '',
  style = {}
}) => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const prefersReduced = useReducedMotion();
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayText(texts[0]);
      return;
    }

    const currentText = texts[textIndex];
    let typeDelay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentText.length) {
      typeDelay = pauseDuration;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
      typeDelay = 500;
    }

    timeoutRef.current = setTimeout(() => {
      if (isDeleting) {
        setCharIndex((prev) => prev - 1);
        setDisplayText(currentText.substring(0, charIndex - 1));
      } else {
        setCharIndex((prev) => prev + 1);
        setDisplayText(currentText.substring(0, charIndex + 1));
      }
    }, typeDelay);

    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, textIndex, texts, typeSpeed, deleteSpeed, pauseDuration, prefersReduced]);

  return (
    <span className={className} style={style} aria-live="polite">
      {displayText}
      {!prefersReduced && (
        <span
          className="typewriter-cursor"
          style={{
            display: 'inline-block',
            width: '2px',
            height: '1em',
            marginLeft: '2px',
            backgroundColor: 'currentColor',
            animation: 'typewriter-blink 1s step-end infinite',
            verticalAlign: 'text-bottom'
          }}
          aria-hidden="true"
        />
      )}
      <style jsx global>{`
        @keyframes typewriter-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </span>
  );
};

export default Typewriter;