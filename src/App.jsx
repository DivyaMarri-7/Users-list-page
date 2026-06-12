import { useState, useEffect } from 'react'
import { 
  Search, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Briefcase, 
  AlertTriangle, 
  Inbox, 
  RotateCcw
} from 'lucide-react'
import './App.css'

const AVATAR_GRADIENTS = [
  'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
  'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', 
  'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
  'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
  'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)', 
  'linear-gradient(135deg, #ec4899 0%, #d946ef 100%)', 
  'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)', 
  'linear-gradient(135deg, #84cc16 0%, #65a30d 100%)', 
]

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchUsers = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
      }
      const data = await response.json()
      setUsers(data)
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while fetching users.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const getInitials = (name) => {
    if (!name) return ''
    const parts = name.split(' ')
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name.slice(0, 2).toUpperCase()
  }

  const filteredUsers = users.filter(user => {
    const term = searchTerm.toLowerCase()
    return (
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      user.company.name.toLowerCase().includes(term)
    );
  })

  const renderSkeletons = () => {
    return Array.from({ length: 6 }).map((_, index) => (
      <div className="skeleton-card" key={`skeleton-${index}`}>
        <div className="card-header">
          <div className="skeleton-avatar shimmer" />
          <div className="user-meta" style={{ width: '100%' }}>
            <div className="skeleton-line title shimmer" />
            <div className="skeleton-line subtitle shimmer" />
          </div>
        </div>
        <div className="divider" />
        <div className="card-body">
          <div className="skeleton-line shimmer short" />
          <div className="skeleton-line shimmer medium" />
          <div className="skeleton-line shimmer" />
          <div className="skeleton-line shimmer short" />
        </div>
      </div>
    ))
  }

  return (
    <div className="container">
      <header className="header">
        <h1 className="title-gradient">Users Directory</h1>
        <p className="subtitle">
          Discover and connect with members of our team. Search by name, username, email, or company.
        </p>

        {!error && (
          <div className="search-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search users"
            />
          </div>
        )}
      </header>

      {loading ? (
        <main className="card-grid" aria-busy="true" aria-label="Loading users">
          {renderSkeletons()}
        </main>
      ) : error ? (
        <main>
          <div className="error-container" role="alert">
            <div className="error-icon-wrapper">
              <AlertTriangle size={32} />
            </div>
            <h2 className="error-title">Unable to Load Directory</h2>
            <p className="error-message">{error}</p>
            <button className="btn-retry" onClick={fetchUsers}>
              <RotateCcw size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
              Try Again
            </button>
          </div>
        </main>
      ) : filteredUsers.length === 0 ? (
        <main>
          <div className="empty-container">
            <Inbox className="empty-icon" />
            <h2 className="empty-title">No Results Found</h2>
            <p className="empty-text">
              We couldn't find any team members matching "{searchTerm}"
            </p>
            <button className="btn-clear" onClick={() => setSearchTerm('')}>
              Clear Search
            </button>
          </div>
        </main>
      ) : (
        <main className="card-grid">
          {filteredUsers.map((user) => {
            const avatarBg = AVATAR_GRADIENTS[user.id % AVATAR_GRADIENTS.length]
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`
            )}`
            const websiteUrl = user.website.startsWith('http') ? user.website : `https://${user.website}`

            return (
              <article className="user-card" key={user.id}>
                <div className="card-header">
                  <div className="avatar" style={{ background: avatarBg }}>
                    {getInitials(user.name)}
                  </div>
                  <div className="user-meta">
                    <h2 className="user-name" title={user.name}>{user.name}</h2>
                    <p className="user-username">@{user.username}</p>
                  </div>
                </div>

                <div className="divider" />

                <div className="card-body">
                  <div className="info-row">
                    <Mail className="info-icon" />
                    <span className="info-content">
                      <a href={`mailto:${user.email}`} title={`Email ${user.name}`}>
                        {user.email}
                      </a>
                    </span>
                  </div>

                  <div className="info-row">
                    <Phone className="info-icon" />
                    <span className="info-content">
                      <a href={`tel:${user.phone}`} title={`Call ${user.name}`}>
                        {user.phone}
                      </a>
                    </span>
                  </div>

                  <div className="info-row">
                    <Globe className="info-icon" />
                    <span className="info-content">
                      <a 
                        href={websiteUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        title={`Visit website of ${user.name}`}
                      >
                        {user.website}
                      </a>
                    </span>
                  </div>

                  <div className="info-row">
                    <Briefcase className="info-icon" />
                    <span className="info-content">
                      <span className="company-name">{user.company.name}</span>
                      <span className="company-catchphrase">"{user.company.catchPhrase}"</span>
                    </span>
                  </div>

                  <div className="info-row">
                    <MapPin className="info-icon" />
                    <span className="info-content">
                      <a 
                        href={mapsUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        title="View location on Google Maps"
                      >
                        {user.address.street}, {user.address.suite}, {user.address.city}
                      </a>
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </main>
      )}
    </div>
  )
}

export default App
