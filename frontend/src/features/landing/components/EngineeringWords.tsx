"use client";

const words = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Docker",
  "PostgreSQL",
  "Git",
  "Linux",
  "Kafka",
  "JWT",
  "Redis",
  "REST API",
  "WebRTC",
  "Kubernetes",
  "Microservices",
];

export default function EngineeringWords() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {words.map((word, index) => {
        const column = index % 5;
        const row = Math.floor(index / 5);

        return (
          <div
            key={word}
            style={{
              left: `${10 + column * 18}%`,
              top: `${15 + row * 25}%`,
            }}
            className="
              engineering-word
              absolute
              font-mono
              text-xl
              font-semibold
              tracking-widest
              text-cyan-300/20
              whitespace-nowrap
              select-none
              opacity-0
              will-change-transform
            "
          >
            {word}
          </div>
        );
      })}
    </div>
  );
}