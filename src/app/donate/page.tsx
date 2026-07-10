import { submitDomesticDonation } from './actions'
import { createClient } from '@/lib/supabaseServer'

export default async function DonatePage({ searchParams }: { searchParams: { success?: string, error?: string } }) {
  const supabase = await createClient()
  const { data: campaigns } = await supabase.from('campaigns').select('*').eq('status', 'active').in('donation_scope', ['domestic', 'both'])

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold text-navy-900 mb-6 text-center">Domestic Donation</h2>
        
        {searchParams?.success && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 mb-6 rounded">
            <p className="text-emerald-700 font-medium">Thank you! Your donation request has been submitted and is pending verification.</p>
          </div>
        )}

        <form action={submitDomesticDonation} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Donor Name</label>
              <input type="text" name="donor_name" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input type="tel" name="phone" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Admission No (Optional)</label>
              <input type="text" name="admission_no" className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Campaign</label>
              <select name="campaign_id" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm">
                <option value="">Select Campaign</option>
                {campaigns?.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Amount (INR)</label>
              <input type="number" name="amount" min="1" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
              <select name="payment_method" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm">
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Transaction ID</label>
              <input type="text" name="transaction_id" placeholder="Provide transaction ref no if paid online" className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Notes</label>
              <textarea name="notes" rows={3} className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm"></textarea>
            </div>
          </div>
          
          <div className="pt-4">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500">
              Submit Donation Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
