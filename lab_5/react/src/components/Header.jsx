function Header({ name, profession, email, theme, onThemeToggle }) {
  return (
    <header className="rounded-2xl bg-gradient-to-r from-blue-800 to-indigo-700 p-6 text-white shadow-lg sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-4xl font-bold tracking-wide">{name}</h1>
        <button
          type="button"
          onClick={onThemeToggle}
          className="shrink-0 rounded-full border border-blue-300 bg-white/10 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-300"
        >
          {theme === 'dark' ? 'Світла тема' : 'Темна тема'}
        </button>
      </div>
      <p className="mt-3 text-xl text-blue-100">{profession}</p>
      <p className="mt-2">
        Email:{' '}
        <a
          className="font-semibold underline decoration-blue-300 underline-offset-4 hover:text-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      </p>
    </header>
  )
}

export default Header
