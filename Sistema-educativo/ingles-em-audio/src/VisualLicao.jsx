export default function VisualLicao({ item, rotulo, className }) {
  if (item.videoImagem) {
    return (
      <video
        className={`video-visual ${className || ""}`}
        src={item.videoImagem}
        aria-label={rotulo}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }

  return <span className={className} role="img" aria-label={rotulo}>{item.imagem}</span>;
}
