import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function StudentDashboard() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
  
  // Also get any donations linked to them
  const { data: donations } = await supabase.from('donations')
    .select('*')
    .or(`donor_name.eq."${profile?.full_name}",student_id.eq."${profile?.id}"`)
    
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-navy-900 mb-8">My Dashboard</h1>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Welcome, {profile?.full_name}</h2>
          <p className="text-gray-600">Role: {profile?.role}</p>
          <div className="mt-4">
            <Link href="/donate" className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700">Make a Donation</Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">My Donations</h2>
          </div>
          <div className="p-6">
            {donations && donations.length > 0 ? (
              <div className="space-y-4">
                {donations.map((d) => (
                  <div key={d.id} className="border border-gray-200 rounded p-4 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-800">₹{d.amount}</p>
                      <p className="text-sm text-gray-500">Date: {new Date(d.created_at).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${d.payment_status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {d.payment_status}
                      </span>
                    </div>
                    <div>
                       {d.payment_status === 'verified' && (
                          <Link href={`/receipts/${d.id}`} className="text-emerald-600 hover:underline text-sm font-medium">Receipt</Link>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">You have not made any donations yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
