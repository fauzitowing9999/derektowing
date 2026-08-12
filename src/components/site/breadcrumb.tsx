import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex items-center gap-2">
        <li>
          <Link to="/" className="transition-colors hover:text-primary-deep">
            Beranda
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="size-4" />
        </li>
        <li className="font-semibold text-primary-deep" aria-current="page">
          {current}
        </li>
      </ol>
    </nav>
  );
}
