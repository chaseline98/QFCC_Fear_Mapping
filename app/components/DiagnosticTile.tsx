interface DiagnosticTileProps {
  title: string;
  description: string;
}

export default function DiagnosticTile({ title, description }: DiagnosticTileProps) {
  return (
    <div
      className="
        rounded-xl
        border-[2px]
        border-[var(--card-border)]
        bg-white/90
        p-6
        shadow-sm
        hover:shadow-md
        transition
      "
    >
      <p
        className="
          font-oswald
          uppercase
          tracking-[0.25em]
          text-[var(--orange-soul)]
          text-sm
          mb-2
        "
      >
        {title}
      </p>
      <p className="font-inter text-[var(--text-primary)]/85 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}
