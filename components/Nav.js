import Button from "./Button";
export default function Nav({ links, onDownload }) {
  return (
    <header className="top">
      <a className="logo" href="#">DoDot<span>.</span></a>
      <nav className="links">{links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
      <Button variant="light" onClick={onDownload}>Download</Button>
    </header>
  );
}
