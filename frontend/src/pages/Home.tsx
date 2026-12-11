import { Hero } from "../components/home/Hero"
import { WhyUs } from "../components/home/WhyUs"
import { ServicesIslands } from "../components/home/ServicesIslands"
import { Pricing } from "../components/home/Pricing"
import { ToolsSection } from "../components/home/ToolsSection"
import { HowItWorks } from "../components/home/HowItWorks"
import { DocumentTabs } from "../components/home/DocumentTabs"
import { BlogPreview } from "../components/home/BlogPreview"
import { WorkStandards } from "../components/home/Testimonials"
import { PhotoBand } from "../components/home/PhotoBand"
import { FaqStrip } from "../components/home/FaqStrip"
import { CtaSplit } from "../components/home/CtaSplit"

export default function Home() {
  return (
    <div className="bg-canvas grain">
      <Hero />
      <WhyUs />
      <ServicesIslands />
      <Pricing />
      <ToolsSection />
      <HowItWorks />
      <DocumentTabs />
      <BlogPreview />
      <WorkStandards />
      <PhotoBand />
      <FaqStrip />
      <CtaSplit />
    </div>
  )
}
