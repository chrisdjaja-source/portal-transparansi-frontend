// app/page.js
'use client'
import { supabase } from '../lib/supabase'

export default function Home() {
  const handleLoginGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'http://localhost:3000/dashboard'
      }
    })
    if (error) console.error('Error login:', error.message)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-xl shadow-md p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Portal Transparansi Keuangan Lingkungan</h1>
        <p className="text-gray-600 mb-8">Platform live untuk iuran dan laporan keuangan warga</p>
        
        <button 
          onClick={handleLoginGoogle}
          className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Masuk dengan Google
        </button>
      </div>
    </main>
  )
}