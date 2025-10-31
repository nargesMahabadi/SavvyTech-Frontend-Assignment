import { useState, useEffect } from "react";

export const TypingAnimation = () => {
  const texts = [
    "SavvyTech Frontend Assignment",
    "Built with TypeScript  & TailwindCSS",
    "Narges Mahabadi",
  ];
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    const currentText = texts[textIndex];
    let timeout: number;

    if (!isDeleting && displayedText.length < currentText.length) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentText.slice(0, displayedText.length + 1));
      }, 80);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentText.slice(0, displayedText.length - 1));
      }, 40);
    } else if (!isDeleting && displayedText.length === currentText.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1200);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % texts.length);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, textIndex, texts]);

  return (
    <div className="flex justify-center items-center rounded-lg h-48">
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black dark:text-white">
        {displayedText}
        <span className="ml-1 animate-blink">|</span>
      </h1>
    </div>
  );
};
