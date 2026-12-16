import { NotrixAmbientGrid } from '@/components/notrix/NotrixAmbientGrid';
import { NotrixDemoDialog } from '@/components/notrix/NotrixDemoDialog';
import { NotrixFooter } from '@/components/notrix/NotrixFooter';
import { NotrixHeader } from '@/components/notrix/NotrixHeader';
import { NotrixHero } from '@/components/notrix/NotrixHero';
import { NotrixHomeSections } from '@/components/notrix/NotrixHomeSections';

export function NotrixLandingPage() {
  return (
    <div className="notrix-site relative w-full overflow-x-clip bg-white text-neutral-950">
      <NotrixAmbientGrid />
      <div className="relative z-10">
        <div className="mx-auto w-full max-w-screen-2xl px-3 pt-3 sm:px-5 sm:pt-6">
          <NotrixHeader />
        </div>
        <NotrixHero />
        <NotrixHomeSections />
        <NotrixFooter />
        <NotrixDemoDialog />
      </div>
    </div>
  );
}
