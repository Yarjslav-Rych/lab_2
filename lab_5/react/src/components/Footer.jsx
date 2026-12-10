import { useEffect, useState } from 'react'

function Footer({ name }) {
  const [systemInfo] = useState(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      online: navigator.onLine,
      screen: `${screen.width}x${screen.height}`,
    }

    return Object.entries(info).map(([key, value]) => [key, String(value)])
  })

  useEffect(() => {
    systemInfo.forEach(([key, value]) => {
      localStorage.setItem(`lab4_${key}`, String(value))
    })
  }, [systemInfo])

  return (
    <footer className="mt-8 border-t border-slate-200 pt-5 text-center text-sm text-slate-500 dark:border-slate-700">
      <p>&copy; 2026 {name}</p>
      <div className="mt-3 grid gap-1 break-all">
        {systemInfo.map(([key, value]) => (
          <span key={key}>
            {key}: {value}
          </span>
        ))}
      </div>
    </footer>
  )
}

export default Footer
