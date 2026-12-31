import React from 'react'
import Hero from '../../HomeComp/Hero/Hero'
import IntroSection from '../../HomeComp/IntroSection/IntroSection'
import ServicesSection from '../../HomeComp/ServicesSection/ServicesSection'
import FeaturedProjects from '../../HomeComp/FeaturedProjects/FeaturedProjects'
import WhyVara from '../../HomeComp/WhyVara/WhyVara'
import PresenceSection from '../../HomeComp/PresenceSection/PresenceSection'
import FinalCTA from '../../HomeComp/FinalCTA/FinalCTA'
import DesignPhilosophy from '../../HomeComp/DesignPhilosophy/DesignPhilosophy'
import MaterialDesignLanguage from '../../HomeComp/MaterialDesignLanguage/MaterialDesignLanguage'

const Home = () => {
  return (
    <>
    <Hero/>
    <IntroSection/>
    <ServicesSection/>
    <FeaturedProjects/>
    <DesignPhilosophy />
    <WhyVara/>
    <PresenceSection/>
    <MaterialDesignLanguage/> 
    <FinalCTA/>
    </>
  )
}

export default Home