"use client"
import { useState } from "react"
import Screen from "@/layout/Screen"
import AnimatedWrapper from "@/utils/AnimatedWrapper"
import type { ResolvedAssets } from "@/utils/assets"
import GridBand from "../GridBand"
import TiltSurface from "../TiltSurface"
import SearchCommand from "../SearchCommand"
import InfoCard from "../PageComponent/InfoCard"
import AboutMe from "../PageComponent/AboutMe"
import Experience from "../PageComponent/Experience"
import Skills from "../PageComponent/Skills"
import Projects from "../PageComponent/Projects"
import Achievements from "../PageComponent/Achievements"
import Resume from "../PageComponent/Resume"
import Connect from "../PageComponent/Connect"
import Footer from "../PageComponent/Footer"
import Nav from "../PageComponent/Nav"

interface IndexPageProps {
  assets: ResolvedAssets
}

const IndexPage = ({ assets }: IndexPageProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <>
      <GridBand>
        <div className="py-3">
          <TiltSurface
            maxTilt={4}
            scaleOnHover={1.005}
            className="rounded-lg overflow-hidden"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-1/2 -translate-y-1/2 h-28 rounded-full bg-zinc-400/15 dark:bg-white/[0.06] blur-[64px]"
              />
              <div
                style={{ transform: "translateZ(14px)" }}
                className="relative dot-matrix h-[120px] md:h-[195px] w-full [mask-image:radial-gradient(ellipse_92%_88%_at_50%_50%,#000_68%,transparent_100%)]"
              />
            </div>
          </TiltSurface>
        </div>
      </GridBand>

      <GridBand>
        <div className="py-5 md:py-6">
          <AnimatedWrapper delay={0.1}>
            <InfoCard
              profileImage={assets.profileImage}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          </AnimatedWrapper>
        </div>
      </GridBand>

      <GridBand showCrosshairs={false}>
        <div className="py-6 flex flex-col gap-8">
          <AnimatedWrapper delay={0.2}>
            <AboutMe />
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.3}>
            <Experience companyLogos={assets.companyLogos} />
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.4}>
            <Skills />
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.5}>
            <Projects projectImages={assets.projectImages} />
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.6}>
            <Achievements />
          </AnimatedWrapper>
          <AnimatedWrapper delay={0.7}>
            <Resume
              resumePath={assets.resumePath}
              resumeFileName={assets.resumeFileName}
            />
          </AnimatedWrapper>
        </div>
      </GridBand>

      {/* Diagonal hatch transition band separating main sections from Connect */}
      <div className="w-full border-b border-dashed border-black/15 dark:border-white/15">
        <div className="relative w-[calc(100%-16px)] md:w-[800px] mx-auto h-5 bg-hatch" />
      </div>

      <GridBand>
        <div className="py-4">
          <AnimatedWrapper delay={0.8}>
            <Connect />
          </AnimatedWrapper>
        </div>
      </GridBand>

      <Screen>
        <div className="pt-6">
          <AnimatedWrapper delay={0.9}>
            <Footer />
          </AnimatedWrapper>
        </div>
      </Screen>

      <Nav />
      <SearchCommand isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}

export default IndexPage
