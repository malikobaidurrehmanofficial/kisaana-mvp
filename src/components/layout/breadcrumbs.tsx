'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
}

function capitalizeSegment(segment: string): string {
  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const pathname = usePathname();

  const breadcrumbItems: BreadcrumbItem[] = items ?? generateFromPathname(pathname);

  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center gap-1.5 text-sm text-muted-foreground', className)}>
      {/* Home icon */}
      <Link
        href="/dashboard"
        className="flex items-center hover:text-primary transition-colors"
        aria-label="Dashboard"
      >
        <Home className="h-4 w-4" />
      </Link>

      {breadcrumbItems.map((item, index) => {
        const isLast = index === breadcrumbItems.length - 1;

        return (
          <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />

            {isLast || !item.href ? (
              <span
                className={cn(
                  isLast && 'text-foreground font-medium'
                )}
                aria-current={isLast ? 'page' : undefined}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

function generateFromPathname(pathname: string): BreadcrumbItem[] {
  const segments = pathname.split('/').filter(Boolean);

  // Skip the first segment if it's 'dashboard' since Home already links there
  const startIndex = segments[0] === 'dashboard' ? 1 : 0;

  return segments.slice(startIndex).map((segment, index) => {
    const href = '/' + segments.slice(0, startIndex + index + 1).join('/');
    const label = capitalizeSegment(segment);

    return { label, href };
  });
}

export default Breadcrumbs;
