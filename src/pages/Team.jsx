import React from 'react'

const team = [
  {name: 'Alice Martin', role: 'Directrice Technique', bio: 'Expert en sécurité offensive et architecture.'},
  {name: 'Benoît Dubois', role: 'Lead Pentester', bio: 'Spécialiste tests d\'intrusion et Red Team.'},
  {name: 'Chloé Laurent', role: 'Consultante', bio: 'Conformité, gouvernance et gestion des risques.'},
]

export default function Team(){
  return (
    <section className="flex flex-col gap-8">
      <header>
        <h2 className="text-2xl font-bold">Notre équipe</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Des spécialistes passionnés par la sécurité.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {team.map(member => (
          <div key={member.name} className="p-6 bg-white rounded-lg shadow-sm dark:bg-gray-800">
            <div className="h-24 w-24 bg-gray-200 dark:bg-gray-700 rounded-full mb-4" />
            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-sm text-sky-600">{member.role}</p>
            <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{member.bio}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
