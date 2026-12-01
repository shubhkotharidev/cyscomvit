import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Showcase from '../components/Showcase.jsx'
import Writeups from '../components/Writeups.jsx'
import Journey from '../components/Journey.jsx'
import JoinCta from '../components/JoinCta.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Showcase />
      <Writeups />
      <Journey />
      <JoinCta />
    </>
  )
}