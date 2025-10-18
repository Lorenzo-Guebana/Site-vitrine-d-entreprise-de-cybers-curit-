import React from 'react'
import { ArrowRight } from 'lucide-react'

export default function Home(){
  return (
    <section className="flex flex-col gap-10">
      <div className="rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold">Protégez votre entreprise contre les menaces numériques</h2>
          <p className="mt-4 text-sky-100/90">CyberShield fournit des audits, des tests d'intrusion, du conseil et des formations pour renforcer votre posture de sécurité.</p>
          <div className="mt-6 flex gap-3">
            <a href="/contact" className="inline-flex items-center gap-2 bg-white text-sky-700 px-4 py-2 rounded-md font-semibold">Contactez-nous <ArrowRight size={16}/></a>
            <a href="/services" className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 rounded-md">Nos services</a>
          </div>
        </div>
        <div className="bg-white/10 p-6 rounded-lg hidden md:block">
          <img src="/src/assets/illustration_security.svg" alt="Illustration sécurité" className="w-72"/>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-gray-800">
          <h3 className="font-semibold">Audit de sécurité</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Analyse complète de votre infrastructure, processus et code.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-gray-800">
          <h3 className="font-semibold">Pentest & Red Team</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Tests d'intrusion manuels et simulés pour trouver les failles critiques.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm dark:bg-gray-800">
          <h3 className="font-semibold">Formation & Consulting</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Accompagnement stratégique et montée en compétence de vos équipes.</p>
        </div>
      </div>
    </section>
  )
}
