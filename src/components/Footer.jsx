import React from 'react'
import { Mail, Phone, MapPin, Github } from 'lucide-react'

export default function Footer(){
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 mt-12">
      <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold">CyberShield</h3>
          <p className="text-gray-600 dark:text-gray-300 mt-2">Protection, audit et formation pour sécuriser vos actifs numériques.</p>
          <div className="flex gap-4 mt-4 text-gray-600 dark:text-gray-300">
            <a href="#" aria-label="GitHub" className="hover:text-gray-900 dark:hover:text-white"><Github size={20}/></a>
            <a href="#" aria-label="Contact" className="hover:text-gray-900 dark:hover:text-white"><Mail size={20}/></a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold">Services</h4>
            <ul className="mt-2 text-gray-600 dark:text-gray-300">
              <li>Audit</li>
              <li>Pentest</li>
              <li>Consulting</li>
              <li>Formation</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold">Contact</h4>
            <ul className="mt-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-center gap-2"><Phone size={16}/> +33 1 23 45 67 89</li>
              <li className="flex items-center gap-2"><Mail size={16}/> contact@cybershield.example</li>
              <li className="flex items-center gap-2"><MapPin size={16}/> Paris, France</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100 dark:border-gray-700 text-center py-4 text-sm text-gray-600 dark:text-gray-300">© {new Date().getFullYear()} CyberShield — Tous droits réservés</div>
    </footer>
  )
}
