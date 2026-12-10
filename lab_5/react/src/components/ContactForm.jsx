import { useEffect, useState } from 'react'

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('lab4_contact_closed') === 'true') return undefined

    const timeoutId = setTimeout(() => setIsOpen(true), 60000)
    return () => clearTimeout(timeoutId)
  }, [])

  const closeModal = () => {
    setIsOpen(false)
    sessionStorage.setItem('lab4_contact_closed', 'true')
  }

  const handleSubmit = (event) => {
    const form = event.currentTarget
    if (!form.action.endsWith('/YOUR_FORM_ID')) return

    event.preventDefault()
    const formData = new FormData(form)
    const subject = encodeURIComponent('Зворотний зв’язок із лабораторної роботи')
    const body = encodeURIComponent(
      `Ім’я: ${formData.get('name')}\n` +
      `Email: ${formData.get('email')}\n` +
      `Телефон: ${formData.get('phone')}\n\n` +
      `Повідомлення:\n${formData.get('message')}`
    )
    window.location.href = `mailto:Jirychak@gmail.com?subject=${subject}&body=${body}`
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 text-slate-800 shadow-2xl">
        <button
          type="button"
          onClick={closeModal}
          className="absolute right-3 top-2 text-3xl text-slate-500 hover:text-slate-900"
          aria-label="Закрити"
        >
          &times;
        </button>
        <h2 id="contact-title" className="mb-4 text-2xl font-bold text-blue-900">
          Форма зворотного зв&apos;язку
        </h2>
        <form
          action="https://formspree.io/f/YOUR_FORM_ID"
          method="POST"
          onSubmit={handleSubmit}
          className="grid gap-3"
        >
          <label htmlFor="contact-name">Ім’я</label>
          <input id="contact-name" name="name" type="text" required className="rounded-lg border border-slate-300 px-3 py-2" />

          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" required className="rounded-lg border border-slate-300 px-3 py-2" />

          <label htmlFor="contact-phone">Номер телефону</label>
          <input id="contact-phone" name="phone" type="tel" required className="rounded-lg border border-slate-300 px-3 py-2" />

          <label htmlFor="contact-message">Повідомлення</label>
          <textarea id="contact-message" name="message" rows="4" required className="rounded-lg border border-slate-300 px-3 py-2" />

          <button type="submit" className="mt-2 rounded-lg bg-blue-700 px-4 py-3 font-bold text-white hover:bg-blue-800">
            Надіслати
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactForm
