import Banner from '../components/Banner/Banner'
import Gallery from '../components/Gallery/Gallery'
import Collapse from '../components/Collapse/Collapse'
import Slider from '../components/Slider/Slider'
import HousingInfo from '../components/HousingInfo/HousingInfo'
import housings from '../../logements.json'

function Home() {
  return (
    <div className="home">
      <Banner image={housings[0].cover} title="Chez vous, partout et ailleurs" />
      <Gallery housings={housings} />
      {/* pour tester les composants, a enlever plus tard */}
      {/* <Slider pictures={housings[0].pictures} />
      <HousingInfo logement={housings[0]} />
      <Collapse title="Description" content={housings[0].description} /> */}
    </div>
  )
}

export default Home
