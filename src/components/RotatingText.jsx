import { useEffect, useState } from "react";

export default function RotatingText({ texts, interval = 3000 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % texts.length);
    }, interval);

    return () => clearInterval(id);
  }, [texts.length, interval]);

  return (
    <p
      key={index}
      className="
        mt-4 text-white/70 leading-relaxed max-w-xl
        transition-all duration-500 ease-out
        opacity-0 translate-y-2
        animate-fadeIn
      "
    >
      {texts[index]}
    </p>
  );
}
