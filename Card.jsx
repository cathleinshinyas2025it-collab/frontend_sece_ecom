
function Card(props) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img className="product-image" src={props.image} alt={props.title} loading="lazy" />
        {props.onAdd && (
          <button
            className="product-heart"
            type="button"
            onClick={() => props.onAdd(props)}
            aria-label={`Add ${props.title} to bag`}
          >
            +
          </button>
        )}
      </div>
      <div className="product-info">
        <span className="product-category">{props.category || 'Selected for you'}</span>
        <h2 className="product-title">{props.title}</h2>
        <div className="product-bottom">
          <span className="product-price">${Number(props.price).toFixed(2)}</span>
          <span className="product-rating" aria-label="Rated 4.5 out of 5">★ 4.5</span>
        </div>
      </div>
    </article>
  )
}

export default Card