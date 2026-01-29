import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

import Header from './components/Header'
import SearchBar from './components/SearchBar'
import Categories from './components/Categories'
import ImageGrid from './components/ImageGrid'
import Pagination from './components/Pagination'

const API_URL = 'https://api.unsplash.com/search/photos'
const IMAGES_PER_PAGE = 24

const CATEGORIES = [
  'Ferrari','Lamborghini','Porsche','Tesla','BMW','Mercedes',
  'Audi','Bugatti','McLaren','Rolls-Royce','Aston Martin'
]

function App() {
  const [query, setQuery] = useState('Unsplash')
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)

  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    handleSearch()
  }, [query, currentPage])

  const handleSearch = async () => {
    try {
      setLoading(true)
      setError(false)

      const { data } = await axios.get(
        `${API_URL}?query=${query}&page=${currentPage}&per_page=${IMAGES_PER_PAGE}`,
        {
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
          },
        }
      )

      setImages(data.results)
      setTotalPages(Math.ceil(data.total / IMAGES_PER_PAGE))
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6420AA] via-[#4c1d95] to-[#2a0f4d] text-white px-6 pb-10">
      <div className="max-w-7xl mx-auto space-y-10">

        <Header />

        <SearchBar
          query={query}
          setQuery={setQuery}
          setCurrentPage={setCurrentPage}
          inputRef={inputRef}
        />

        <Categories
          categories={CATEGORIES}
          setQuery={setQuery}
          setCurrentPage={setCurrentPage}
        />

        {loading && <p className="text-center animate-pulse text-[#FFB5DA]">Loading images...</p>}
        {error && <p className="text-center text-[#FF3EA5]">Failed to fetch images</p>}
        {!loading && !error && images.length === 0 && (
          <p className="text-center text-[#FFB5DA]/80">No results found</p>
        )}

        {!loading && !error && <ImageGrid images={images} />}

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        )}

      </div>
    </div>
  )
}

export default App
