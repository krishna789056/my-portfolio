import { useEffect, useState } from "react";

const roles = [
  "Full Stack Java Developer",
  "GenAI Developer",
  "Spring Boot Engineer",
  "React Frontend Developer",
  "Backend API Specialist",
];

export default function TypingText() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timer;

    if (!deleting && charIndex < current.length) {
      timer = setTimeout(() => {
        setText(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 80);
    } else if (deleting && charIndex > 0) {
      timer = setTimeout(() => {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 50);
    } else if (!deleting && charIndex === current.length) {
      timer = setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, deleting, roleIndex]);

  return (
    <p className="mt-2 text-lg md:text-xl text-blue-500 text-blue-100/70 font-mono">
      {text}
      <span className="ml-0.5 animate-pulse"></span>
    </p>
  );
}
