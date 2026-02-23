import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { CollectionsSection } from "@/components/collections-section"
import { WhyUsSection } from "@/components/why-us-section"
import { ShowroomSection } from "@/components/showroom-section"
import { ConsultationSection } from "@/components/consultation-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CollectionsSection />
      <WhyUsSection />
      <ShowroomSection />
      <ConsultationSection />
      <Footer />
    </main>
  )
}
