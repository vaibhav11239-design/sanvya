"use client";

const words = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Docker",
  "PostgreSQL",
  "WebRTC",
  "XML",
  "Git",
  "Linux",
  "Kafka",
];

export default function FloatingWords() {
  return (
    <>
      {words.map((word, index) => (
        <span
          key={word}
          className="absolute text-white/5 text-sm select-none"
          style={{
            left: `${10 + (index % 5) * 20}%`,
            top: `${15 + Math.floor(index / 5) * 45}%`,
          }}
        >
          {word}
        </span>
      ))}
    </>
  );
}