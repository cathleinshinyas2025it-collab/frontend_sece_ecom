import { useState, useEffect, useMemo } from 'react';
import Card from '../Card'
import { API_BASE_URL } from './api'

function Products() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const token = localStorage.getItem('token')

    const loadPublicProducts = () => fetch('https://fakestoreapi.com/products', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('We couldn’t load the collection. Please try again.')
        return response.json()
      })

    const loadBackendProducts = () => fetch(`${API_BASE_URL}/products?maxlimit=100`, {
      signal: controller.signal,
      headers: { Authorization: `Bearer ${token}` },
    }).then(async (response) => {
      if (!response.ok) throw new Error('BACKEND_PRODUCTS_UNAVAILABLE')
      return response.json()
    })

    const request = token ? loadBackendProducts().catch(() => loadPublicProducts()) : loadPublicProducts()
    request
      .then((loadedProducts) => setProducts(Array.isArray(loadedProducts) ? loadedProducts : []))
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [])

  const categories = useMemo(
    () => ['All', ...new Set(products.map((product) => product.category || 'Everly collection'))],
    [products]
  )

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || (product.category || 'Collection') === category
    const matchesSearch = (product.title || '').toLowerCase().includes(search.trim().toLowerCase())
    return matchesCategory && matchesSearch
  }), [products, category, search])

  const addToBag = (product) => {
    const storedBag = (() => {
      try {
        return JSON.parse(localStorage.getItem('everly-bag') || '[]')
      } catch {
        return []
      }
    })()
    const key = product.id || product._id || product.title
    const nextBag = storedBag.some((item) => item.key === key)
      ? storedBag
      : [...storedBag, {
          key,
          title: product.title,
          price: product.price,
          image: product.image,
        }]
    localStorage.setItem('everly-bag', JSON.stringify(nextBag))
    window.dispatchEvent(new Event('everly-bag-updated'))
  }

  return (
    <main className="page-shell">
      <section className="page-intro">
        <p className="eyebrow">The collection</p>
        <h1>Find your next favorite.</h1>
        <p>A considered mix of everyday essentials, accessories, and little things worth discovering.</p>
        <div className="products-toolbar">
          <input
            className="search-input"
            type="search"
            placeholder="Search the collection"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search products"
          />
          <div className="category-list" aria-label="Filter by category">
            {categories.map((item) => (
              <button
                className={`category-chip${category === item ? ' selected' : ''}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="section-wrap">
        {loading && <p className="status-message" role="status">Finding the good stuff…</p>}
        {error && <p className="status-message" role="alert">{error}</p>}
        {!loading && !error && visibleProducts.length === 0 && (
          <p className="status-message">No products match that search. Try another name or category.</p>
        )}
        {!loading && !error && (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <Card
                key={product.id || product._id}
                image={product.image}
                title={product.title}
                price={product.price}
                category={product.category || 'Everly collection'}
                id={product.id || product._id}
                onAdd={addToBag}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Products