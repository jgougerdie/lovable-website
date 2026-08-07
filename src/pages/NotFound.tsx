import { Link } from "react-router-dom";
import { PageMeta } from "@/components/layout/PageMeta";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <PageMeta title="Page Not Found" />
      <p className="eyebrow mb-6">404</p>
      <h1 className="font-display text-display-lg font-medium uppercase text-paper">Frame Not Found.</h1>
      <p className="mt-4 max-w-md text-paper-muted">
        The page you&rsquo;re looking for was cut from the final edit. Let&rsquo;s get you back on track.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  );
}
