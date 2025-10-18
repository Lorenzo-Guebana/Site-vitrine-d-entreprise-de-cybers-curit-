import React, {useEffect, useState} from 'react'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(()=>{
    try{
      return localStorage.getItem('theme') || 'light'
    }catch{ return 'light'}
  })

  useEffect(()=>{
    const root = document.documentElement
    if(theme === 'dark'){
      root.classList.add('dark')
      localStorage.setItem('theme','dark')
    }else{
      root.classList.remove('dark')
      localStorage.setItem('theme','light')
    }
  },[theme])

  return (
    <button aria-label="Toggle theme" onClick={()=>setTheme(t=> t === 'dark' ? 'light' : 'dark')} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
      {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>} 
    </button>
  )
}
