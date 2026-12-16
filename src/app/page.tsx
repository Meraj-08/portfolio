'use client'

import OnekoCat from "@/components/OnekoCat"
import NewHeroSection from "@/components/HomeContent"
import PortfolioIntro from "@/components/PortfolioIntro"

export default function Home() {
  return (
      <div>
        {/* <OnekoCat /> */}
        <PortfolioIntro />
        <NewHeroSection />
      </div>
  );
}
