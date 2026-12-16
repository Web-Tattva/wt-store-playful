import { Container } from "@/components/primitives";
import { HeaderStoreActions } from "@/components/store/header-store-actions";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import type { Site } from "@/lib/schema";
import { telHref } from "@/lib/site-utils";

import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { SiteLogo } from "./site-logo";

export function Header({ site }: { site: Site }) {
  const { ui, nav } = site;
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95">
      <Container className="flex h-header items-center justify-between gap-4">
        <SiteLogo site={site} homeLabel={ui.home} preload />

        <nav aria-label={ui.menuTitle} className="hidden lg:block">
          <NavLinks
            links={nav.main}
            className="flex items-center gap-1"
            externalLabel={ui.externalLinkSuffix}
          />
        </nav>

        <div className="flex items-center gap-1">
          <HeaderStoreActions />
          {site.features.themeToggle ? <ThemeToggle label={ui.toggleTheme} /> : null}
          <MobileMenu
            links={nav.main}
            cta={nav.cta}
            title={ui.menuTitle}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
            externalLabel={ui.externalLinkSuffix}
            callLabel={ui.callNow}
            telHref={telHref(site.contact.phone)}
          />
        </div>
      </Container>
    </header>
  );
}
