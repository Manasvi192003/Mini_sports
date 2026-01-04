import { useEffect, useState } from "react";

const texts = [
    "Live Sports. Real-Time Action.",
  "Upcoming Matches at Your Fingertips",

  "Save Matches You Love",
  "Your Personalized Sports Hub",
  
];

export default function TypingText() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[index];

    if (!isDeleting && subIndex === currentText.length) {
      setTimeout(() => setIsDeleting(true), 1200);
      return;
    }

    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? 60 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index]);

  return (
    <h2 className="text-2xl md:text-3xl font-semibold text-blue-400 h-10">
      {texts[index].substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </h2>
  );
}
