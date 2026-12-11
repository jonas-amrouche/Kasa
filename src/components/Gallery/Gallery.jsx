import Card from '../Card/Card'
import './Gallery.scss'

function Gallery({ housings }) {
  return (
    <div className="gallery">
      {housings.map((housing) => (
        <Card key={housing.id} id={housing.id} title={housing.title} cover={housing.cover} />
      ))}
    </div>
  )
}

export default Gallery
