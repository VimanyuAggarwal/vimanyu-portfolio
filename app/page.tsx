import Link from "next/link";
import { HeroSection } from "@/components/home/hero-section";
import { DocumentaryStrip } from "@/components/home/documentary-strip";
import { WorkSection } from "@/components/home/work-section";
import { WritingBrain } from "@/components/home/writing-brain";
import { LifeSection } from "@/components/home/life-section";
import { NowPreview } from "@/components/home/now-preview";
import { ContactCTA } from "@/components/home/contact-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DocumentaryStrip />
      <WorkSection />
      <WritingBrain />
      <LifeSection />
      <NowPreview />
      <ContactCTA />
    </>
  );
}
