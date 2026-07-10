import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { IndianRupee, Globe, Users, TrendingUp } from 'lucide-react'

export default async function AdminDashboard() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', session.user.id).single()
  if (profile?.role !== 'admin' && profile?.role !== 'super_admin') redirect('/dashboard')

  // Fetch stats
  const { data: donations } = await supabase.from('donations').select('*')
  
  const totalCollection = donations?.filter(d => d.payment_status === 'verified').reduce((acc, curr) => acc + (curr.amount_in_inr || 0), 0) || 0
  const domesticCollection = donations?.filter(d => d.payment_status === 'verified' && d.donor_type !== 'foreign_donor').reduce((acc, curr) => acc + (curr.amount_in_inr || 0), 0) || 0
  const foreignCollection = donations?.filter(d => d.payment_status === 'verified' && d.donor_type === 'foreign_donor').reduce((acc, curr) => acc + (curr.amount_in_inr || 0), 0) || 0
  const pendingCount = donations?.filter(d => d.payment_status === 'pending').length || 0

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-navy-900 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 mr-4">
              <IndianRupee className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Verified Collection</p>
              <p className="text-2xl font-bold text-gray-900">₹{totalCollection.toLocaleString()}</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
              <IndianRupee className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Domestic Collection</p>
              <p className="text-2xl font-bold text-gray-900">₹{domesticCollection.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-navy-100 text-navy-600 mr-4">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Foreign Collection (INR)</p>
              <p className="text-2xl font-bold text-gray-900">₹{foreignCollection.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center">
            <div className="p-3 rounded-full bg-amber-100 text-amber-600 mr-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Verifications</p>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <Link href="/campaigns" className="bg-navy-800 text-white px-4 py-2 rounded shadow hover:bg-navy-900">Manage Campaigns</Link>
          <Link href="/reports" className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded shadow-sm hover:bg-gray-50">View Reports</Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h2 className="text-xl font-bold text-gray-800">Recent Donations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount (INR)</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {donations?.slice(0, 10).map((d) => (
                  <tr key={d.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{d.donor_name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{d.amount_in_inr?.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{d.donor_type}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${d.payment_status === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {d.payment_status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {d.payment_status === 'pending' && (
                         <form action={`/api/verify-donation`} method="POST" className="inline">
                           <input type="hidden" name="donation_id" value={d.id} />
                           <button type="submit" className="text-emerald-600 hover:text-emerald-900">Verify</button>
                         </form>
                      )}
                      {d.payment_status === 'verified' && d.receipt_no && (
                        <Link href={`/receipts/${d.id}`} className="text-blue-600 hover:text-blue-900">View Receipt</Link>
                      )}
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
