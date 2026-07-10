import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function CampaignsPage() {
  const supabase = await createClient()
  const { data: campaigns } = await supabase.from('campaigns').select('*').order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-navy-900">Donation Campaigns</h1>
          {/* Realistically, check if admin before showing 'Create Campaign' button */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns?.map((c) => (
            <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900 line-clamp-2">{c.title}</h2>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${c.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
                    {c.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-6 line-clamp-3">{c.description}</p>
                
                {c.target_amount && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Target</span>
                      <span className="font-bold text-navy-900">₹{c.target_amount.toLocaleString()}</span>
                    </div>
                    {/* Placeholder for progress bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                )}
                
                <div className="flex justify-between items-center text-sm text-gray-500 mt-4 border-t border-gray-100 pt-4">
                  <span>Scope: <span className="font-medium text-gray-900 capitalize">{c.donation_scope}</span></span>
                  <Link href={`/${c.donation_scope === 'foreign' ? 'foreign-donate' : 'donate'}`} className="text-emerald-600 font-semibold hover:text-emerald-700">
                    Donate Now &rarr;
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
