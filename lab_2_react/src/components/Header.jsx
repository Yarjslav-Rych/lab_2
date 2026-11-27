function Header({ name, profession, email }) {
  return (
    <header className="cv-header">
      <h1>{name}</h1>
      <p>{profession}</p>
      <p>
        Email:{' '}
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </header>
  )
}

export default Header
