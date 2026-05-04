import HomeBannersGrid from "../components/homeComponents/HomeBannersGrid"
import HomeBar from "../components/homeComponents/HomeBar"
import HomeHero from "../components/homeComponents/HomeHero"
import HomeJourney from "../components/homeComponents/HomeJourney"
import HomePopularProducts from "../components/homeComponents/HomePopularProducts"
import HomeStory from "../components/homeComponents/HomeStory"


function Home() {
  return (
    <div>
        <HomeStory />
        <HomeHero />
        <HomePopularProducts/>
        <HomeBar/>
        <HomeBannersGrid/>
        <HomeJourney/>
        
    </div>
  )
}

export default Home
