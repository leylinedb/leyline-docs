import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { Mark } from '@/components/mark';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2.5 transition-colors hover:text-foreground">
          <Mark size={30} />
          <span className="font-brand text-xl font-[550] tracking-[-0.025em]">Leyline</span>
        </span>
      ),
      // Back to the landing page, which is a different application on the
      // same origin - so a plain href, never a Next link.
      url: '/',
    },
    // The landing page is dark only, and a docs theme switch that disagrees
    // with the site around it reads as a bug rather than a feature.
    themeSwitch: { enabled: false },
    // No githubUrl until the repository is public - a nav icon that leads
    // to a 404 is worse than no icon.
  };
}
