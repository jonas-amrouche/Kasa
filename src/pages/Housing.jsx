import { useParams, Navigate } from 'react-router-dom'
import Slider from '../components/Slider/Slider'
import HousingInfo from '../components/HousingInfo/HousingInfo'
import Collapse from '../components/Collapse/Collapse'
import housings from '../../logements.json'
import './Housing.scss'

function Housing() {
  const { id } = useParams()
  const housing = housings.find((housing) => housing.id === id)

  // id inconnue dans l'url : on envoie sur la 404
  if (!housing) {
    return <Navigate to="/404" replace />
  }

  return (
    <div className="housing">
      <Slider pictures={housing.pictures} />
      <HousingInfo housing={housing} />
      <div className="housing-collapses">
        <Collapse title="Description" content={housing.description} />
        <Collapse
          title="Équipements"
          content={
            <ul>
              {housing.equipments.map((equipment) => (
                <li key={equipment}>{equipment}</li>
              ))}
            </ul>
          }
        />
      </div>
    </div>
  )
}

export default Housing
