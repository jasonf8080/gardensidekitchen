import { SEO } from '../components/main'
import { MenuHero, MenuSection } from '../components/Menu'
import { menuNewYearsEve } from '../data/data.js'

function Menu() {
  return (
    <>
      <SEO
        title="Menu | Gardenside Kitchen & Coffee Bar, South Salem NY"
        description="Coffee, focaccias, cheese boards, and local wine at Gardenside Kitchen, inside Gossett's Nursery in South Salem, NY — browse our full food and drink menu here."
        path="/menu"
      />
      <MenuHero />
      <MenuSection
        heading="New Year’s Eve Menu"
        items={menuNewYearsEve}
        tone="light"
      />
    </>
  )
}

export default Menu
