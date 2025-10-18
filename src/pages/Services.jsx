import React from 'react'
import { ShieldCheck, Target, Users, BookOpen } from 'lucide-react'

const services = [
  {title: 'Audit', icon: ShieldCheck, desc: "Évaluation complète de la sécurité technique et organisationnelle."},
  {title: 'Pentest', icon: Target, desc: "Tests d'intrusion ciblés (web, infra, applicatif)."},
  {title: 'Consulting', icon: Users, desc: "Conseil stratégique en cybersécurité et conformité."},
  {title: 'Formation', icon: BookOpen, desc: "Ateliers et formations sur la sécurité pour vos équipes."},
]

export default function Services(){
  return (
    <section className="flex flex-col gap-8">
      <header>
        <h2 className="text-2xl font-bold">Nos services</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Des offres modulaires adaptées aux PME et grandes entreprises.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map(s=> (
          <article key={s.title} className="p-6 bg-white rounded-lg shadow-sm dark:bg-gray-800 flex gap-4 items-start">
            <s.icon size={28} className="text-sky-600"/>
            <div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{s.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
