import { useParams } from 'react-router-dom'
import Slider from '../components/Slider/Slider'
import HousingInfo from '../components/HousingInfo/HousingInfo'
import housings from '../../logements.json'

function Housing() {
  const { id } = useParams()
  const housing = housings.find((housing) => housing.id === id)

  if (!housing) {
    return <p>Logement introuvable</p>
  }

  return (
    <div className="housing">
      <Slider pictures={housing.pictures} />
      <HousingInfo housing={housing} />
    </div>
  )
}

export default Housing
