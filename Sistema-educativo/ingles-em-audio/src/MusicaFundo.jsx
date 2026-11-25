import { useEffect, useRef, useState } from "react";

export default function MusicaFundo() {
  const audioRef = useRef(null);
  const [silenciado, setSilenciado] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0.2;
    let ativo = true;
    function iniciarMusica() {
      if (!ativo || audio.muted) return;
      audio.play().then(removerEventos).catch(() => {});
    }
    function removerEventos() {
      document.removeEventListener("click", iniciarMusica);
      document.removeEventListener("keydown", iniciarMusica);
    }
    document.addEventListener("click", iniciarMusica);
    document.addEventListener("keydown", iniciarMusica);
    iniciarMusica();
    return () => {
      ativo = false;
      removerEventos();
      audio.pause();
    };
  }, []);

  function alternarSom() {
    const audio = audioRef.current;
    const novo = !audio.muted;
    audio.muted = novo;
    setSilenciado(novo);
    if (novo) audio.pause();
    else audio.play().catch(console.error);
  }

  return (
    <>
      <audio ref={audioRef} src="/audio/vitoria.mp3" loop preload="auto" />
      <button type="button" className="botao-musica" onClick={alternarSom} aria-pressed={silenciado}>
        {silenciado ? "Ativar música" : "Silenciar música"}
      </button>
    </>
  );
}
