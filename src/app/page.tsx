'use client'

import OnekoCat from "@/components/OnekoCat"
import NewHeroSection from "@/components/HomeContent"
import PortfolioIntro from "@/components/PortfolioIntro"
import styles from "./page.module.css"

export default function Home() {
  return (
      <div>
        {/* <OnekoCat /> */}
        <PortfolioIntro />
        <NewHeroSection />
        <div aria-hidden="true" className={styles.bottomBlur} />
      </div>
  );
}
