// app/dashboard/page.js
'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [bills, setBills] = useState([])
  const router = useRouter()

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/') // Redirect ke login jika belum masuk
      } else {
        setUser(session.user)
        fetchBills(session.user.id)
      }
    }
    checkUser()
  }, [])

  const fetchBills = async (userId) => {
    // Mengambil tagihan dari Supabase
    const { data, error } = await supabase
      .from('bills')
      .select('*')
    if (!error) setBills(data)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Dashboard Warga</h1>
          <button onClick={handleLogout} className="text-red-500 font-semibold">Logout</button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
          <h2 className="text-lg font-semibold mb-4">Tagihan Saya</h2>
          {bills.length === 0 ? (
            <p className="text-gray-500">Tidak ada tagihan saat ini.</p>
          ) : (
            <ul>
              {bills.map(bill => (
                <li key={bill.id} className="border-b py-3 flex justify-between">
                  <span>{bill.description}</span>
                  <span className="font-bold">Rp {bill.amount}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}