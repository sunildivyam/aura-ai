import { Command } from "lucide-react";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Aura home">
      <span className="brand-mark">
        <Command size={21} strokeWidth={2.5} />
      </span>
      <span className="brand-name">
        aura<span>.</span>
      </span>
    </Link>
  );
}
