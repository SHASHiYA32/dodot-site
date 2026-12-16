import Button from "./Button";
export default function DownloadCta({ version, onDownload }) {
  return (
    <section className="dl">
      <div className="dl-in">
        <div className="dl-mark">DoDot<span>.</span></div>
        <p>Download v{version}, or pick an older build from the panel.</p>
        <Button size="lg" onClick={onDownload}>{`Download DoDot v${version}`}</Button>
      </div>
    </section>
  );
}
