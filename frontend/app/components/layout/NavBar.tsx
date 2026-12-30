'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import ThemeToggle from '../shared/ThemeToggle'
import { useState } from 'react'

const links = [
  {href: '/dashboard', label: 'Dashboard'},
  {href: '/incidents', label: 'Incident'},
  {href: '/teams', label: 'Teams'}
]

const NavBar = () => {
  const [username, setUsername] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("username");
    }

    return null;
  });


  const router = useRouter();
  const pathname = usePathname();
  if (['/login', '/signup'].includes(pathname)) return null;

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('username');
    setUsername(null);
    router.replace('/login');
  };


  return(
    <header className=" relative flex flex-wrap items-center justify-between border-b border-border gap-y-3 px-4 md:px-8 py-3">
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold bg-indigo-600 w-8 h-8 rounded-sm flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.6)]">
          O
        </span>
        <span className="text-base sm:text-base font-bold hidden sm:inline">
          OpsMonitor
          <span className="text-indigo-600 shadow-[0_0_0_rgba(99,102,241,0.8)]">
            Intelligence
          </span>
        </span>
      </div>

      <nav className="order-last w-full flex justify-center gap-6 
      md:order-0 md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2">
        {links.map((link) => { 
          const isActive = pathname === link.href
          return(
            <Link
              key={link.href}
              href={link.href}
              className={`
                font-bold text-sm md:text-base hover:text-slate-900 dark:hover:text-white transition-colors duration-200
                ${isActive 
                  ? 'text-indigo-600 dark:text-indigo-400 underline' 
                  : 'text-slate-500 dark:text-slate-400'
                } 
              `}
            >
              {link.label}
            </Link>
          )
        })
        }
      </nav>
        <div  className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <span className='hidden sm:inline text-sm'>{username}</span>
          <button 
            onClick={logout}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-red-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-red-400 dark:border-slate-700"
          >Logout</button>
        </div>
    </header>
  )
}

export default NavBar;
