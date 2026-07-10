import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Globe, Users } from 'lucide-react'

export default async function GulfCoordinatorDashboard() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
  if (profile?.role !== 'gulf_coordinator') redirect('/dashboard')

  // Fetch chapter info
  const { data: chapter } = await supabase.from('gulf_chapters').select('*').eq('id', profile.gulf_chapter_id).single()
  
  // Fetch stats for chapter
  const { data: donations } = await supabase.from('donations').select('*').eq('gulf_chapter_id', profile.gulf_chapter_id || '00000000-0000-0000-0000-000000000000') // or coordinator_id
  
  const totalCollected = donations?.filter(d => d.payment_status === 'verified').reduce((acc, curr) => acc + (curr.amount || 0), 0) || 0
  const totalInr = donations?.filter(d => d.payment_status === 'verified').reduce((acc, curr) => acc + (curr.amount_in_inr || 0), 0) || 0
  
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-navy-900 mb-2">Gulf Coordinator Dashboard</h1>
        <p className="text-gray-600 mb-8">Chapter: {chapter?.chapter_name || 'Unassigned'} ({chapter?.country})</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Collected (Local Currency)</p>
              <p className="text-2xl font-bold text-gray-900">{totalCollected.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 mr-4">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total INR Equivalent</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalInr.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <Link href="/foreign-donate" className="bg-navy-800 text-white px-4 py-2 rounded shadow hover:bg-navy-900">Add Foreign Donation Manually</Link>
          <a href="/api/export-donations" className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded shadow-sm hover:bg-gray-50">Export Chapter Report</a>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Chapter Donors</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {donations?.map((d) => (
                  <tr key={d.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{d.donor_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{d.amount?.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{d.currency}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${d.payment_status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {d.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
