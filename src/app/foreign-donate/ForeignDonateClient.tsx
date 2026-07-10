'use client'

import { useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { submitForeignDonation } from './actions'

// Note: Using client component here because we want interactive calculation
export default function ForeignDonateClient({ campaigns }: { campaigns: any[] }) {
  const [amount, setAmount] = useState<number>(0)
  const [exchangeRate, setExchangeRate] = useState<number>(22) // Default approx AED to INR
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold text-navy-900 mb-2 text-center">Foreign / Gulf Donation</h2>
        <p className="text-center text-gray-500 mb-6">Support from anywhere in the world</p>

        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-8 rounded-r-md">
          <div className="flex">
            <AlertCircle className="h-6 w-6 text-amber-600 mr-3" />
            <div>
              <h3 className="text-sm font-bold text-amber-800">Compliance Warning</h3>
              <p className="text-sm text-amber-700 mt-1">
                Before making foreign donations, please ensure you are eligible. All foreign contributions are subject to FCRA regulations and require prior management approval.
              </p>
            </div>
          </div>
        </div>

        <form action={submitForeignDonation} className="space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Donor Name</label>
              <input type="text" name="donor_name" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">WhatsApp / Phone Number</label>
              <input type="tel" name="phone" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <input type="text" name="country" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Campaign</label>
              <select name="campaign_id" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm">
                <option value="">Select Campaign</option>
                {campaigns?.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Currency</label>
                <select name="currency" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm">
                  <option value="AED">AED</option>
                  <option value="SAR">SAR</option>
                  <option value="QAR">QAR</option>
                  <option value="OMR">OMR</option>
                  <option value="KWD">KWD</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount</label>
                <input type="number" name="amount" min="1" onChange={(e) => setAmount(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">Exchange Rate</label>
                <input type="number" step="0.01" name="exchange_rate" value={exchangeRate} onChange={(e) => setExchangeRate(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm bg-gray-50" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount (INR Equivalent)</label>
                <input type="number" readOnly value={amount * exchangeRate} className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm sm:text-sm bg-gray-100 font-bold" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Payment Method</label>
              <select name="payment_method" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm">
                <option value="SWIFT">Bank Transfer / SWIFT</option>
                <option value="Remittance">Remittance</option>
                <option value="Manual Coordinator">Manual Coordinator Collection</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700">Bank Reference No</label>
              <input type="text" name="bank_reference_no" placeholder="Reference Number" className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm" />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Notes / Remarks</label>
              <textarea name="notes" rows={3} className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-navy-600 sm:text-sm"></textarea>
            </div>
          </div>
          
          <div className="pt-4">
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-lg text-sm font-medium text-white bg-navy-800 hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-900">
              Submit Foreign Donation Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
