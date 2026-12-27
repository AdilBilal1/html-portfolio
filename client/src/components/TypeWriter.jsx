// Typewriter effect for hero roles
import { useEffect, useState } from 'react';

export default function TypeWriter({ words, typeSpeed = 70, deleteSpeed = 40, pause = 1600 }) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timer;

    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timer = setTimeout(
        () => {
          setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, wordIdx, words, typeSpeed, deleteSpeed, pause]);

  return (
    <span>
      {text}
      <span className="cursor">&nbsp;</span>
    </span>
  );
}
