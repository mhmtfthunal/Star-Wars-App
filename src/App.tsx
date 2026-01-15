import { Link, Route, Routes } from 'react-router-dom'
import StarshipDetailPage from './pages/StarshipDetailPage'
import StarshipListPage from './pages/StarshipListPage'

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <Link className="app-title" to="/">
          Star Wars Starships
        </Link>
        <p className="app-subtitle">
          Explore starships from the Star Wars API.
        </p>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<StarshipListPage />} />
          <Route path="/starships/:id" element={<StarshipDetailPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
