"use client";

import { useEffect, useState } from "react";

export default function Confete() {
  const [ReactConfetti, setReactConfetti] = useState(null);
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Respeita quem prefere menos animação e evita gastar CPU à toa.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelado = false;

    function atualizar() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar);

    // Carrega a biblioteca só depois da hidratação, fora do bundle inicial.
    import("react-confetti").then((modulo) => {
      if (!cancelado) setReactConfetti(() => modulo.default);
    });

    return () => {
      cancelado = true;
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  if (!ReactConfetti || !tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
