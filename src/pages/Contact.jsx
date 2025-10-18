import React, {useState} from 'react'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''})
  const [sent, setSent] = useState(false)

  function handleSubmit(e){
    e.preventDefault()
    // Demo: just simulate send
    setSent(true)
    setTimeout(()=> setSent(false), 3000)
  }

  return (
    <section className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold">Contactez-nous</h2>
      <p className="text-gray-600 dark:text-gray-300 mt-2">Envoyez-nous un message et notre équipe vous répondra sous 24h.</p>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <input required className="p-3 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700" placeholder="Votre nom" value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} />
        <input required type="email" className="p-3 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700" placeholder="Email" value={form.email} onChange={e=>setForm(f=>({...f, email:e.target.value}))} />
        <textarea required rows={6} className="p-3 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700" placeholder="Message" value={form.message} onChange={e=>setForm(f=>({...f, message:e.target.value}))} />
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-sky-600 text-white rounded-md font-semibold" type="submit">Envoyer</button>
          {sent && <span className="text-green-600">Message envoyé (simulation)</span>}
        </div>
      </form>
    </section>
  )
}
