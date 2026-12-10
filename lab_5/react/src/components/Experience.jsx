function Experience() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-3 text-2xl font-bold text-blue-900">Досвід та навчальні проєкти</h2>
      <article>
        <h3 className="text-lg font-semibold text-indigo-700">Навчальний проєкт «Особисте резюме»</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">2026 — теперішній час</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-600">
          <li>Створив семантичну структуру вебсторінки на HTML5.</li>
          <li>Налаштував контроль версій проєкту за допомогою Git.</li>
        </ul>
      </article>
    </section>
  )
}

export default Experience
