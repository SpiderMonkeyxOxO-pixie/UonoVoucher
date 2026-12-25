import { Seo } from '../components/Seo';
import { Hero } from '../components/Hero';
import { UpcomingGameSection } from '../components/UpcomingGameSection';
import { CategoryRibbon } from '../components/CategoryRibbon';
import { GamesPreviewSection } from '../components/GamesPreviewSection';
import { PromoCodeSection } from '../components/PromoCodeSection';
import { GuidesSection } from '../components/GuidesSection';
import { LatestBlogSection } from '../components/LatestBlogSection';
import { TransparencySection } from '../components/TransparencySection';

export function Home() {
  return (
    <>
      <Seo
        title="Uono & Uono Play Promo Codes, Vouchers and Games | UonoVoucher"
        description="UonoVoucher is an independent hub for Uono and Uono Play: manually reviewed promo codes, vouchers and status updates across every documented Uono game."
        path="/"
      />
      <Hero />
      <UpcomingGameSection
        name="Glow Rummy"
        image="/games/glow-rummy.webp"
        releaseDate="2027-01-04T08:00:00+05:30"
        releaseTimeLabel="8:00 AM IST"
      />
      <PromoCodeSection />
      <CategoryRibbon />
      <GamesPreviewSection />
      <LatestBlogSection />
      <GuidesSection />
      <TransparencySection />
    </>
  );
}
