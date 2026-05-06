import { useState, useEffect, useRef } from 'react';

const phrases = [
  "Building scalable microservices at Verizon",
  "Crafting React interfaces that delight users",
  "Architecting systems for 400K+ daily requests",
  "Turning complex problems into elegant solutions",
  "Passionate about clean code & secure systems",
  "Full Stack Engineer who loves what she builds",
];

export default function TypingEffect() {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const tick = () => {
      if (!isDeleting) {
        setText(currentPhrase.slice(0, text.length + 1));
        if (text.length + 1 === currentPhrase.length) {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setText(currentPhrase.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          return;
        }
      }
    };

    timeoutRef.current = setTimeout(tick, isDeleting ? 30 : 60);
    return () => clearTimeout(timeoutRef.current);
  }, [text, isDeleting, phraseIndex]);

  return (
    <span className="inline-block min-h-[1.5em]">
      <span className="text-muted">{text}</span>
      <span className="typing-cursor"></span>
    </span>
  );
}
