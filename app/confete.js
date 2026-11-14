"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
