import Link from "next/link";

interface CTAButtonProps {
  href: string;
  label: string;
}

export default function CTAButton({ href, label }: CTAButtonProps) {
  return (
    <Link href={href}>
      <button
        className="
          btn-pulse
          w-full
          rounded-full
          bg-gradient-to-r
          from-[var(--orange-soul)]
          to-[var(--crimson-red)]
          px-10
          py-4
          font-oswald
          uppercase
          tracking-[0.35em]
          text-white
          shadow-[0_18px_35px_rgba(255,107,53,0.35)]
          hover:scale-[1.02]
          transition
        "
      >
        {label}
      </button>
    </Link>
  );
}
