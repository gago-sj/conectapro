'use client'
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'
const nav = [
  { label: 'Início', href: '/' },
  { label: 'Solicitar Orçamento', href: '/solicitar-orcamento' },
  { label: 'Profissionais', href: '/profissionais' },
  { label: 'Suporte', href: '/suporte' },
  { label: 'Contato', href: '/contato' },
]
export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:bg-gray-900/80 dark:border-gray-800">
      <div className="container h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68c206198ae5641ce123dd45/943d6b07a_ChatGPTImage10desetde202519_28_14.png"
            alt="ConectaPro Logo"
            className="h-10 w-auto"
          />
          <span className="font-semibold hidden sm:block">ConectaPro</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2 text-sm">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}
