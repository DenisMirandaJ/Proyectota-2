import { Footer } from "@/components/footer";
import FarewellNoteSection from "@/components/farewell-note-section";
import { HeroSection } from "@/components/hero-section";
import MediaSection from "@/components/media-section";
import MessagesSection from "@/components/messages-section";
import { MotherTributeSection } from "@/components/mother-tribute-section";
import VirtualWorldsSection from "@/components/virtual-worlds-section";
import ScreenshotsSection from "@/components/screenshots-section";
import { Separator } from "@/components/separator";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Separator />
      <MotherTributeSection />
      <Separator />
      <FarewellNoteSection />
      <Separator />
      <MediaSection />
      <Separator />
      <ScreenshotsSection />
      <Separator />
      <MessagesSection />
      <Separator />
      <VirtualWorldsSection />
      <Footer />
    </main>
  );
}
