import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useScrollReveal';

const Typewriter = ({
  texts = ['Full-Stack Developer', 'Problem Solver', 'System Architect', 'Automation Enthusiast'],
  typeSpeed = 80,
  deleteSpeed = 50,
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
    let typeDelay;

    if (isDeleting) {
      // Deleting phase
      if (charIndex > 0) {
        typeDelay = deleteSpeed;
      } else {
        // Finished deleting, switch to typing with next text
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
        typeDelay = typeSpeed;
      }
    } else {
      // Typing phase
      if (charIndex < currentText.length) {
        typeDelay = typeSpeed;
      } else {
        // Finished typing, start deleting after brief gap
        setIsDeleting(true);
        typeDelay = 500; // gap before deleting
      }
    }

    timeoutRef.current = setTimeout(() => {
      if (isDeleting) {
        setCharIndex((prev) => prev - 1);
        setDisplayText((prev) => prev.slice(0, -1));
      } else {
        setCharIndex((prev) => prev + 1);
        setDisplayText(currentText.substring(0, charIndex + 1));
      }
    }, typeDelay);

    return () => clearTimeout(timeoutRef.current);
  }, [charIndex, isDeleting, textIndex, texts, typeSpeed, deleteSpeed, prefersReduced]);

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