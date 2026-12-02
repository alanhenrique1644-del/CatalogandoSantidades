export default function TituloSecao({ title, aside }) {
  return (
    <div className="section-heading" data-reveal>
      <h2>{title}</h2>
      {aside}
    </div>
  );
}
