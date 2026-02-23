/**
 * Compute minimal transfers so everyone is settled.
 * Each person has a balance = what they spent - their fair share.
 * Positive balance = should receive money, negative = should pay.
 * Returns array of { from, to, amount }.
 */
export function calculateSettlements(members, expenses) {
  const n = members.length
  if (n === 0) return null

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)
  const sharePerPerson = total / n

  const spentByMember = {}
  members.forEach((m) => (spentByMember[m.id] = 0))
  expenses.forEach((e) => {
    spentByMember[e.memberId] = (spentByMember[e.memberId] || 0) + e.amount
  })

  const balanceByMember = {}
  members.forEach((m) => {
    balanceByMember[m.id] = (spentByMember[m.id] || 0) - sharePerPerson
  })

  const payers = members
    .filter((m) => balanceByMember[m.id] < -0.01)
    .map((m) => ({ ...m, balance: -balanceByMember[m.id] }))
    .sort((a, b) => b.balance - a.balance)
  const receivers = members
    .filter((m) => balanceByMember[m.id] > 0.01)
    .map((m) => ({ ...m, balance: balanceByMember[m.id] }))
    .sort((a, b) => b.balance - a.balance)

  const transfers = []
  let i = 0
  let j = 0
  while (i < payers.length && j < receivers.length) {
    const pay = payers[i]
    const rec = receivers[j]
    const amount = Math.min(pay.balance, rec.balance)
    if (amount >= 0.01) {
      transfers.push({
        from: pay,
        to: rec,
        amount: Math.round(amount * 100) / 100,
      })
      payers[i] = { ...pay, balance: pay.balance - amount }
      receivers[j] = { ...rec, balance: rec.balance - amount }
    }
    if (payers[i].balance < 0.01) i++
    if (receivers[j].balance < 0.01) j++
  }

  return {
    totalExpense: Math.round(total * 100) / 100,
    sharePerPerson: Math.round(sharePerPerson * 100) / 100,
    spentByMember,
    balanceByMember,
    transfers,
  }
}
