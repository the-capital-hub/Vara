import React from 'react'
import Hero from '../../HomeComp/Hero/Hero'
import IntroSection from '../../HomeComp/IntroSection/IntroSection'
import ServicesSection from '../../HomeComp/ServicesSection/ServicesSection'
import FeaturedProjects from '../../HomeComp/FeaturedProjects/FeaturedProjects'
import WhyVara from '../../HomeComp/WhyVara/WhyVara'
import PresenceSection from '../../HomeComp/PresenceSection/PresenceSection'
import FinalCTA from '../../HomeComp/FinalCTA/FinalCTA'

const Home = () => {
  return (
    <>
    <Hero/>
    <IntroSection/>
    <ServicesSection/>
    <FeaturedProjects/>
    <WhyVara/>
    <PresenceSection/>
    <FinalCTA/>
    </>
  )
}

export default Home