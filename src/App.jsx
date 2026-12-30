import React, { useState } from 'react'

export default function App() {
  const [scores, setScores] = useState([])
  const [patientName, setPatientName] = useState('')
  const [testName, setTestName] = useState('')
  const [scoreValue, setScoreValue] = useState('')

  const handleAddScore = (e) => {
    e.preventDefault()
    if (!patientName.trim() || !testName.trim() || !scoreValue.trim()) return

    const newEntry = {
      id: Date.now(),
      patientName: patientName.trim(),
      testName: testName.trim(),
      scoreValue: scoreValue.trim(),
    }

    setScores([newEntry, ...scores])
    setPatientName('')
    setTestName('')
    setScoreValue('')
  }

  const handleDelete = (id) => {
    setScores(scores.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="border-b border-zinc-800 pb-4">
          <h1 className="text-2xl font-bold tracking-tight">DMD Lab Scores</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Lab test results tracker for dmdlabscores-web
          </p>
        </header>

        <form
          onSubmit={handleAddScore}
          className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-zinc-900 p-4 rounded-xl border border-zinc-800"
        >
          <input
            type="text"
            placeholder="Patient / ID"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
          <input
            type="text"
            placeholder="Test Name (e.g. CK)"
            value={testName}
            onChange={(e) => setTestName(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
          <input
            type="text"
            placeholder="Score / Value"
            value={scoreValue}
            onChange={(e) => setScoreValue(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
          <button
            type="submit"
