import './HousingInfo.scss'

function HousingInfo({ housing }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="housing-info">
      <div className="info-left">
        <h1>{housing.title}</h1>
        <p>{housing.location}</p>
        <ul>
          {housing.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
      <div className="info-right">
        <div className="host">
          <p>{housing.host.name}</p>
          <img src={housing.host.picture} alt={housing.host.name} />
        </div>
        <div className="rating">
          {stars.map((star) => (
            <span key={star} className={star <= housing.rating ? 'star full' : 'star'}>★</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HousingInfo
