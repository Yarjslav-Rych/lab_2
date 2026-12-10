import { useEffect, useState } from 'react'

function Reviews({ theme }) {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/22/comments')
        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`)
        }
        const data = await response.json()
        setReviews(data)
      } catch (loadError) {
        setError(loadError.message)
      }
    }

    loadReviews()
  }, [])

  const cardClass = theme === 'dark'
    ? 'rounded-xl border border-slate-700 bg-slate-800 p-6 shadow-md'
    : 'rounded-xl border border-slate-200 bg-white p-6 shadow-md'

  return (
    <section className={`${cardClass} md:col-span-2`}>
      <h2 className={theme === 'dark' ? 'mb-4 text-2xl font-bold text-blue-300' : 'mb-4 text-2xl font-bold text-blue-900'}>
        Відгуки попередніх роботодавців
      </h2>
      {error && <p className="text-red-500">Не вдалося завантажити відгуки: {error}</p>}
      {!error && reviews.length === 0 && <p>Завантаження відгуків...</p>}
      <div className="grid gap-3 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className={theme === 'dark'
              ? 'rounded-lg border border-slate-700 bg-slate-900 p-4'
              : 'rounded-lg border border-slate-200 bg-slate-50 p-4'}
          >
            <h3 className="font-semibold">{review.name}</h3>
            <p className="mt-1 text-sm text-blue-500">{review.email}</p>
            <p className="mt-2 leading-6">{review.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Reviews
