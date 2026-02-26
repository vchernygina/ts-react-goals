import type { ReactNode } from "react";

type HeaderProps = { image: { src: string; alt: string }; children: ReactNode };

export default function Header({ image, children }: HeaderProps) {
  return (
    <header>
      <img className="image" {...image} />
      {children}
    </header>
  );
}
