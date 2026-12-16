export default function Footer({ repo }) {
  return (
    <footer className="foot">
      <span>© 2026 DoDot</span>
      <nav><a href="#features">Features</a><a href={repo}>GitHub</a><a href="#">Back to top</a></nav>
    </footer>
  );
}
