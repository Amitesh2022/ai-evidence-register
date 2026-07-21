import { useState } from 'react'
import type { FormEvent } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import './forms.css'

type Evidence = { id: number; title: string; owner: string; status: 'Draft' | 'Review' | 'Approved'; priority: 'Low' | 'Medium' | 'High' }
const api = '/api/items'

async function readEvidence(): Promise<Evidence[]> {
  const response = await fetch(api)
  if (!response.ok) throw new Error('The evidence service is unavailable.')
  return response.json()
}

async function createEvidence(item: Omit<Evidence, 'id'>): Promise<Evidence> {
  const response = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) })
  if (!response.ok) throw new Error('The evidence could not be saved.')
  return response.json()
}

function Register() {
  const cache = useQueryClient()
  const [open, setOpen] = useState(false)
  const { data = [], isPending, error } = useQuery({ queryKey: ['evidence'], queryFn: readEvidence })
  const save = useMutation({ mutationFn: createEvidence, onSuccess: () => { cache.invalidateQueries({ queryKey: ['evidence'] }); setOpen(false) } })
  const approved = data.filter((item) => item.status === 'Approved').length
  const high = data.filter((item) => item.priority === 'High').length

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    save.mutate({ title: String(values.get('title')), owner: String(values.get('owner')), status: 'Draft', priority: String(values.get('priority')) as Evidence['priority'] })
  }

  return <main>
    <header className="hero"><div><span className="eyebrow">EU AI assurance workspace</span><h1>AI Evidence Register</h1><p>Keep every AI system's owner, review status and evidence in one clear place.</p></div><button className="primary" onClick={() => setOpen(!open)}>{open ? 'Close form' : 'Add system'}</button></header>
    <section className="metrics" aria-label="Register summary"><article><span>Registered systems</span><strong>{isPending ? '…' : data.length}</strong><small>Shared Java service</small></article><article><span>Approved</span><strong>{approved}</strong><small>Ready for use</small></article><article><span>High priority</span><strong>{high}</strong><small>Needs attention</small></article></section>
    {open && <form className="panel form" onSubmit={submit}><h2>Add an AI system</h2><label>System name<input required name="title" placeholder="Example: Service assistant" /></label><label>Responsible team<input required name="owner" placeholder="Example: Digital Office" /></label><label>Priority<select name="priority"><option>High</option><option>Medium</option><option>Low</option></select></label><button className="primary" disabled={save.isPending}>{save.isPending ? 'Saving…' : 'Save system'}</button>{save.error && <p role="alert">{save.error.message}</p>}</form>}
    <section className="panel"><div className="panel-title"><h2>Registered AI systems</h2><span>{error ? 'Connection problem' : 'Live API data'}</span></div>{error && <p role="alert">{error.message}</p>}{!isPending && !error && data.length === 0 && <p>No systems match this view.</p>}{data.map((item) => <div className="row" key={item.id}><span className={`dot ${item.status === 'Approved' ? '' : 'degraded'}`} /><div><b>{item.title}</b><small>{item.owner} · {item.status}</small></div><strong>{item.priority}</strong></div>)}</section>
  </main>
}

function About() { return <main><header className="hero"><div><span className="eyebrow">Why it matters</span><h1>Evidence people can follow</h1></div></header><section className="panel prose"><h2>A practical path to trustworthy AI</h2><p>Teams can see who owns a system, where its review stands and what needs attention before it is used.</p></section></main> }

export default function App() { return <div className="shell"><nav><b>ClearAI<span>/register</span></b><div><NavLink to="/">Register</NavLink><NavLink to="/about">About</NavLink></div></nav><Routes><Route path="/" element={<Register />} /><Route path="/about" element={<About />} /></Routes></div> }
