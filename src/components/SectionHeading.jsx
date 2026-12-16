import Reveal from "./Reveal";

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "text-center mx-auto max-w-2xl mb-14" : "max-w-2xl mb-14"}>
      {kicker && (
        <p className={`section-kicker mb-4 ${center ? "justify-center" : ""}`}>
          {kicker}
        </p>
      )}
      <h2 className="font-display text-4xl md:text-5xl leading-tight text-ink tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-lg text-ink-muted leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
