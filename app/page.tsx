import { Header } from "../components/header"
import { HeroSection } from "../components/hero-section"
import { CoursesSection } from "../components/courses-section"
import { DonationsSection } from "../components/donations-section"
import { ContactSection } from "../components/contact-section"
import { Footer } from "../components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CoursesSection />
      <DonationsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
