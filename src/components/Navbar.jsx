import React, {useState, useEffect} from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Navbar(){
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    const closeOnEsc = (e)=>{ if(e.key === 'Escape') setOpen(false)}
    window.addEventListener('keydown', closeOnEsc)
    return ()=> window.removeEventListener('keydown', closeOnEsc)
  },[])

  const navClass = ({isActive})=> isActive ? 'text-brand-500 dark:text-brand-100 font-semibold' : 'hover:text-brand-500'

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-sky-600 to-indigo-600 p-2 rounded-md text-white">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M12 2L15 8H9L12 2Z" fill="currentColor" />
              <path d="M12 22L9 16H15L12 22Z" fill="currentColor" />
              <path d="M2 12L8 15V9L2 12Z" fill="currentColor" />
              <path d="M22 12L16 9V15L22 12Z" fill="currentColor" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-bold">CyberShield</h1>
            <p className="text-xs -mt-1 text-gray-500 dark:text-gray-300">Sécurité. Confiance. Résilience.</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={navClass}>Accueil</NavLink>
          <NavLink to="/services" className={navClass}>Services</NavLink>
          <NavLink to="/team" className={navClass}>Équipe</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700" aria-label="Menu" onClick={()=>setOpen(s=>!s)}>
            {open ? <X size={20}/> : <Menu size={20}/>}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
          <div className="px-4 py-4 flex flex-col gap-3">
            <NavLink to="/" onClick={()=>setOpen(false)} className={navClass}>Accueil</NavLink>
            <NavLink to="/services" onClick={()=>setOpen(false)} className={navClass}>Services</NavLink>
            <NavLink to="/team" onClick={()=>setOpen(false)} className={navClass}>Équipe</NavLink>
            <NavLink to="/contact" onClick={()=>setOpen(false)} className={navClass}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  )
}
