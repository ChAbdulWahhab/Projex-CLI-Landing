import { motion as Motion } from "framer-motion";

export const TextGenerateEffect = ({ words, className }) => {
  const wordsArray = words.split(" ");

  return (
    <h1 className={className}>
      {wordsArray.map((word, index) => (
        <Motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.08 }}
          className="inline-block mr-2"
        >
          {word}
        </Motion.span>
      ))}
    </h1>
  );
};
