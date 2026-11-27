function Skills() {
  const skills = [
    'HTML5 (семантична розмітка)',
    'Git та GitHub',
    'Базове розуміння JavaScript',
    'Англійська мова — рівень B1',
  ]

  return (
    <section>
      <h2>Навички</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
