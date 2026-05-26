import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'

interface Tweet {
  id: string
  author: string
  text: string
  createdAt: string
}

const seedTweets: Tweet[] = [
  {
    id: '1',
    author: 'frontend_lover',
    text: 'Hoy aprendimos rutas protegidas en React y quedo brutal.',
    createdAt: 'Hace 2 h',
  },
  {
    id: '2',
    author: 'devf_student',
    text: 'Tip: guarda sesiones en localStorage y protege perfil con Navigate.',
    createdAt: 'Hace 4 h',
  },
]

export function HomePage() {
  const { isAuthenticated, user } = useAuth()
  const [tweets, setTweets] = useState<Tweet[]>(seedTweets)
  const [newTweet, setNewTweet] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isAuthenticated || !user || !newTweet.trim()) {
      return
    }

    const tweet: Tweet = {
      id: crypto.randomUUID(),
      author: user.username,
      text: newTweet.trim().slice(0, 280),
      createdAt: 'Justo ahora',
    }

    setTweets([tweet, ...tweets])
    setNewTweet('')
  }

  return (
    <section className="feed-layout">
      <article className="panel composer-panel">
        <h1>Inicio</h1>
        <p className="muted">Publica ideas, practica estados y prueba autenticacion.</p>

        <form onSubmit={handleSubmit} className="composer-form">
          <textarea
            value={newTweet}
            onChange={(event) => setNewTweet(event.target.value)}
            maxLength={280}
            placeholder={
              isAuthenticated
                ? 'Que esta pasando?'
                : 'Inicia sesion o registrate para poder publicar.'
            }
            disabled={!isAuthenticated}
          />
          <div className="composer-footer">
            <span>{newTweet.length}/280</span>
            <button type="submit" className="solid-btn" disabled={!isAuthenticated}>
              Twittear
            </button>
          </div>
        </form>

        {!isAuthenticated ? (
          <p className="callout">
            Esta funcionalidad esta protegida. <Link to="/auth">Entrar o crear cuenta</Link>
          </p>
        ) : null}
      </article>

      <aside className="panel timeline-panel">
        <h2>Timeline</h2>
        <ul className="tweet-list" aria-label="Lista de tweets">
          {tweets.map((tweet) => (
            <li key={tweet.id} className="tweet-card">
              <p className="tweet-author">@{tweet.author}</p>
              <p>{tweet.text}</p>
              <small>{tweet.createdAt}</small>
            </li>
          ))}
        </ul>
      </aside>
    </section>
  )
}
