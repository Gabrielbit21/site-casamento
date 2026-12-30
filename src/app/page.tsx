import Hero from "@/components/Hero";
import DynamicThemeTest from "@/components/DynamicThemeTest";
import Gallery from "@/components/Gallery";
import StoryTransition from "@/components/StoryTransition";
import WeddingDetails from "@/components/WeddingDetails";
import WhiteTransition from "@/components/WhiteTransition";
import MomentsFeed from "@/components/MomentsFeed";
import Gifts from "@/components/Gifts";
import FloatingMenu from "@/components/FloatingMenu";
import RSVPModal from "@/components/RSVPModal";
import GrandDay from "@/components/GrandDay";
import WeddingModeRefresh from "@/components/WeddingModeRefresh";
import { readWeddingMode, type WeddingSearchParams } from "@/lib/weddingMode";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: WeddingSearchParams }) {
  const query = await searchParams;
  const preview = query.modo === "grande-dia";
  const mode = preview ? "grande-dia" : (await readWeddingMode()) ?? "pre";
  if (mode === "grande-dia") return <GrandDay preview={preview} />;
  return (
    <main>
      <WeddingModeRefresh mode="pre" />
      <DynamicThemeTest />
      <Hero />

      <div id="fotos">
        <Gallery />
      </div>

      <StoryTransition />

      <WeddingDetails />

      <WhiteTransition />

      <div id="momentos">
        <MomentsFeed />
      </div>

      <Gifts />

      <FloatingMenu />

      <RSVPModal />
    </main>
  );
}
