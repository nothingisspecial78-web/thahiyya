import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { FileText, Printer, CheckCircle } from 'lucide-react'

export default async function ReceiptPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  // Simplified auth check - in reality, check if user is admin OR owns this donation
  if (!session) redirect('/login')

  const { data: donation } = await supabase
    .from('donations')
    .select(`
      *,
      campaigns(title)
    `)
    .eq('id', params.id)
    .single()

  if (!donation || donation.payment_status !== 'verified') {
    return <div className="p-8 text-center text-red-600">Receipt not found or donation not verified yet.</div>
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8 print:bg-white print:py-0">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4 flex justify-between print:hidden">
          <Link href="/dashboard" className="text-navy-600 hover:underline">&larr; Back to Dashboard</Link>
          <button onClick={() => {/* Needs client component or plain JS for print */}} className="flex items-center text-emerald-600 hover:text-emerald-700">
            <Printer className="w-4 h-4 mr-1" />
            Print Receipt
          </button>
        </div>

        <div className="bg-white p-8 sm:p-12 rounded-lg shadow-lg border border-gray-200 print:shadow-none print:border-none">
          <div className="text-center mb-8 border-b-2 border-gray-200 pb-6">
            <h1 className="text-3xl font-extrabold text-navy-900 tracking-tight uppercase">College Name</h1>
            <p className="text-gray-500 mt-1">Official Donation Receipt</p>
          </div>

          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-sm text-gray-500 font-medium">Receipt No:</p>
              <p className="text-lg font-bold text-gray-900">{donation.receipt_no}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 font-medium">Date:</p>
              <p className="text-lg font-bold text-gray-900">{new Date(donation.verified_at || donation.created_at).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-100">
            <div className="grid grid-cols-2 gap-y-4">
              <div>
                <p className="text-sm text-gray-500 font-medium">Received From</p>
                <p className="text-gray-900 font-semibold">{donation.donor_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Donor Type</p>
                <p className="text-gray-900 capitalize">{donation.donor_type.replace('_', ' ')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Campaign</p>
                <p className="text-gray-900">{donation.campaigns?.title || 'General Fund'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Payment Method</p>
                <p className="text-gray-900">{donation.payment_method}</p>
              </div>
              {donation.transaction_id && (
                <div className="col-span-2">
                  <p className="text-sm text-gray-500 font-medium">Transaction Reference</p>
                  <p className="text-gray-900 font-mono">{donation.transaction_id || donation.bank_reference_no}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between items-end border-b-2 border-gray-200 pb-6 mb-6">
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">Amount Received</p>
              <p className="text-4xl font-bold text-emerald-600">₹{donation.amount_in_inr?.toLocaleString()}</p>
              
              {donation.currency !== 'INR' && (
                <p className="text-sm text-gray-500 mt-1">
                  Original Amount: {donation.currency} {donation.amount} @ Rate: {donation.exchange_rate}
                </p>
              )}
            </div>
            <div className="flex items-center text-emerald-600">
              <CheckCircle className="w-8 h-8 mr-2" />
              <span className="font-bold text-lg uppercase tracking-wider">Verified</span>
            </div>
          </div>

          <div className="pt-8 flex justify-between items-end">
             <div className="text-sm text-gray-500">
               <p>Thank you for your generous contribution.</p>
               <p className="mt-1">This is a computer generated receipt.</p>
             </div>
             <div className="text-center">
               <div className="w-40 border-b border-gray-400 mb-2"></div>
               <p className="text-sm text-gray-700 font-semibold">Authorized Signatory</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}
