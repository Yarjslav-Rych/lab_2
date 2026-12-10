function Skills() {
  const skills = [
    'HTML5 (семантична розмітка)',
    'Git та GitHub',
    'Базове розуміння JavaScript',
    'Англійська мова — рівень B1',
  ]

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-4 text-2xl font-bold text-blue-900">Навички</h2>
      <ul className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800 shadow-sm hover:scale-105 hover:bg-blue-700 hover:text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
