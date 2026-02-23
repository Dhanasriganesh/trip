import React, { useState, useMemo } from 'react'
import {
  Users,
  MapPin,
  Wallet,
  IndianRupee,
  Plus,
  Trash2,
  Calculator,
  ArrowRight,
  Receipt,
  CheckCircle2,
} from 'lucide-react'
import { calculateSettlements } from '../../utils/settlement'

const PAYMENT_MODES = ['Cash', 'UPI', 'Card', 'Other']
const UNSPLASH_HERO =
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80'
const UNSPLASH_CARD =
  'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&q=80'

function TripExpenseTracker() {
  const [memberCount, setMemberCount] = useState(4)
  const [expenses, setExpenses] = useState([])
  const [showResult, setShowResult] = useState(false)

  const [newExpense, setNewExpense] = useState({
    memberId: '',
    place: '',
    mode: 'UPI',
    amount: '',
  })

  const members = useMemo(() => {
    const n = Math.max(1, Math.min(20, Number(memberCount) || 1))
    return Array.from({ length: n }, (_, i) => ({
      id: `m${i + 1}`,
      name: `Person ${i + 1}`,
    }))
  }, [memberCount])

  const addExpense = (e) => {
    e.preventDefault()
    const amount = parseFloat(newExpense.amount)
    if (!newExpense.memberId || !newExpense.place || !Number.isFinite(amount) || amount <= 0)
      return
    setExpenses((prev) => [
      ...prev,
      {
        id: `e${Date.now()}`,
        memberId: newExpense.memberId,
        place: newExpense.place.trim(),
        mode: newExpense.mode,
        amount,
      },
    ])
    setNewExpense((prev) => ({ ...prev, place: '', amount: '' }))
    setShowResult(false)
  }

  const removeExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id))
    setShowResult(false)
  }

  const settlement = useMemo(() => {
    if (expenses.length === 0) return null
    return calculateSettlements(members, expenses)
  }, [members, expenses])

  const onCalculate = () => setShowResult(true)

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Hero */}
      <div className="relative h-40 sm:h-52 overflow-hidden">
        <img
          src={UNSPLASH_HERO}
          alt="Trip"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-slate-900/40" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
          <h1 className="text-white text-2xl sm:text-3xl font-bold tracking-tight drop-shadow">
            Trip Expense Tracker
          </h1>
          <p className="text-slate-200 text-sm sm:text-base mt-1">
            Add expenses, split fairly, see who pays whom
          </p>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8 -mt-2 sm:-mt-4 relative z-10">
        {/* How many people */}
        <section className="bg-white rounded-2xl shadow-lg shadow-slate-200/80 p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-slate-800 font-semibold text-lg mb-3">
            <Users className="w-5 h-5 text-amber-600" />
            How many people?
          </h2>
          <p className="text-slate-600 text-sm mb-3">They will be called Person 1, Person 2, and so on.</p>
          <div className="flex items-center gap-3">
            <label className="text-slate-600 text-sm">People:</label>
            <input
              type="number"
              min={1}
              max={20}
              value={memberCount}
              onChange={(e) => setMemberCount(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
              className="w-20 rounded-lg border border-slate-300 px-3 py-2.5 text-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
          </div>
        </section>

        {/* Add expense */}
        <section className="bg-white rounded-2xl shadow-lg shadow-slate-200/80 p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-slate-800 font-semibold text-lg mb-4">
            <Receipt className="w-5 h-5 text-amber-600" />
            Add expense
          </h2>
          <form onSubmit={addExpense} className="space-y-3 sm:space-y-4">
            <div>
              <label className="block text-slate-600 text-sm mb-1">Who paid? (Person 1, 2, 3…)</label>
              <select
                value={newExpense.memberId}
                onChange={(e) => setNewExpense((p) => ({ ...p, memberId: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                required
              >
                <option value="">Choose who paid</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name || m.id}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="flex items-center gap-1 text-slate-600 text-sm mb-1">
                <MapPin className="w-4 h-4" /> Place
              </label>
              <input
                type="text"
                placeholder="e.g. Hotel, Restaurant, Fuel"
                value={newExpense.place}
                onChange={(e) => setNewExpense((p) => ({ ...p, place: e.target.value }))}
                className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="flex items-center gap-1 text-slate-600 text-sm mb-1">
                  <Wallet className="w-4 h-4" /> Mode
                </label>
                <select
                  value={newExpense.mode}
                  onChange={(e) => setNewExpense((p) => ({ ...p, mode: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                >
                  {PAYMENT_MODES.map((mode) => (
                    <option key={mode} value={mode}>{mode}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-1 text-slate-600 text-sm mb-1">
                  <IndianRupee className="w-4 h-4" /> Amount
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense((p) => ({ ...p, amount: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-medium py-3 px-4 text-sm transition shadow-md active:scale-[0.98]"
            >
              <Plus className="w-5 h-5" />
              Add expense
            </button>
          </form>
        </section>

        {/* Expense list */}
        {expenses.length > 0 && (
          <section className="bg-white rounded-2xl shadow-lg shadow-slate-200/80 p-4 sm:p-6">
            <h2 className="flex items-center gap-2 text-slate-800 font-semibold text-lg mb-4">
              <Receipt className="w-5 h-5 text-amber-600" />
              Expenses ({expenses.length})
            </h2>
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {expenses.map((e) => {
                const member = members.find((m) => m.id === e.memberId)
                return (
                  <li
                    key={e.id}
                    className="flex items-center justify-between gap-2 py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="font-medium text-slate-800 truncate block">
                        {member?.name || e.memberId} → {e.place}
                      </span>
                      <span className="text-slate-500 text-xs">
                        {e.mode} · ₹{e.amount.toFixed(2)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeExpense(e.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition shrink-0 touch-manipulation"
                      aria-label="Remove expense"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                )
              })}
            </ul>
            <button
              type="button"
              onClick={onCalculate}
              className="mt-4 w-full flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 px-4 text-sm transition shadow-md active:scale-[0.98]"
            >
              <Calculator className="w-5 h-5" />
              Calculate who pays whom
            </button>
          </section>
        )}

        {/* Result */}
        {showResult && settlement && (
          <section className="bg-white rounded-2xl shadow-lg shadow-slate-200/80 overflow-hidden relative">
            <div
              className="relative h-28 sm:h-36 bg-cover bg-center flex items-end p-4 sm:p-6"
              style={{ backgroundImage: `url(${UNSPLASH_CARD})` }}
            >
              <div className="absolute inset-0 bg-slate-900/50" />
              <div className="relative z-10 text-white">
                <p className="text-slate-200 text-sm">Total trip expense</p>
                <p className="text-2xl sm:text-3xl font-bold">₹{settlement.totalExpense.toFixed(2)}</p>
                <p className="text-slate-300 text-sm mt-0.5">
                  ₹{settlement.sharePerPerson.toFixed(2)} per person
                </p>
              </div>
            </div>
            <div className="p-4 sm:p-6 relative -mt-16 sm:-mt-20">
              <div className="absolute top-0 left-0 right-0 h-24 sm:h-28 bg-gradient-to-b from-transparent to-white pointer-events-none" />
              <h2 className="flex items-center gap-2 text-slate-800 font-semibold text-lg mb-4 relative z-10">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                Settlements
              </h2>
              {settlement.transfers.length === 0 ? (
                <p className="text-slate-600 text-sm rounded-xl bg-slate-50 p-4">
                  All square! Everyone has paid their share.
                </p>
              ) : (
                <ul className="space-y-3 relative z-10">
                  {settlement.transfers.map((t, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <span className="font-medium text-slate-800 truncate flex-1 min-w-0">
                        {t.from.name}
                      </span>
                      <span className="flex items-center gap-1 text-amber-700 font-semibold shrink-0">
                        <ArrowRight className="w-4 h-4" />
                        ₹{t.amount.toFixed(2)}
                      </span>
                      <span className="font-medium text-slate-800 truncate flex-1 min-w-0 text-right">
                        {t.to.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="py-6 text-center text-slate-500 text-xs sm:text-sm">
        Split trip expenses fairly · No data leaves your device
      </footer>
    </div>
  )
}

export default TripExpenseTracker
