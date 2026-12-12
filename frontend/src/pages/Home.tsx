import { Hero } from "../components/home/Hero"
import { WhyUs } from "../components/home/WhyUs"
import { ServicesIslands } from "../components/home/ServicesIslands"
import { PremiumGallery } from "../components/home/PremiumGallery"
import { Pricing } from "../components/home/Pricing"
import { ToolsSection } from "../components/home/ToolsSection"
import { HowItWorks } from "../components/home/HowItWorks"
import { DocumentTabs } from "../components/home/DocumentTabs"
import { BlogPreview } from "../components/home/BlogPreview"
import { WorkStandards } from "../components/home/Testimonials"
import { PhotoBand } from "../components/home/PhotoBand"
import { FaqStrip } from "../components/home/FaqStrip"
import { CtaSplit } from "../components/home/CtaSplit"
import { Marquee } from "../components/home/Marquee"
import { StatsBand } from "../components/home/StatsBand"

const marqueeItems = [
  "временная регистрация",
  "~постоянная прописка",
  "миграционный учёт",
  "прописка ребёнка",
  "~оформление для семьи",
  "документы и договор",
]

export default function Home() {
  return (
    <div className="bg-canvas grain">
      <Hero />
      <Marquee items={marqueeItems} tone="dark" />
      <WhyUs />
      <StatsBand />
      <ServicesIslands />
      <PremiumGallery />
      <Pricing />
      <ToolsSection />
      <HowItWorks />
      <DocumentTabs />
      <BlogPreview />
      <WorkStandards />
      <PhotoBand />
      <Marquee items={marqueeItems} tone="light" dual className="border-t-0" />
      <FaqStrip />
      <CtaSplit />
    </div>
  )
}
