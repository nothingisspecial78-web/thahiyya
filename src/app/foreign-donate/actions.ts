'use server'

import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export async function submitForeignDonation(formData: FormData) {
  const supabase = await createClient()
  
  const amount = parseFloat(formData.get('amount') as string)
  const exchangeRate = parseFloat(formData.get('exchange_rate') as string)
  const amountInInr = amount * exchangeRate

  const donationData = {
    donor_type: 'foreign_donor',
    donor_name: formData.get('donor_name') as string,
    phone: formData.get('phone') as string,
    country: formData.get('country') as string,
    campaign_id: formData.get('campaign_id') as string,
    amount: amount,
    currency: formData.get('currency') as string,
    exchange_rate: exchangeRate,
    amount_in_inr: amountInInr,
    payment_method: formData.get('payment_method') as string,
    bank_reference_no: formData.get('bank_reference_no') as string,
    notes: formData.get('notes') as string,
    payment_status: 'pending',
  }

  const { error } = await supabase.from('donations').insert([donationData])

  if (error) {
    console.error('Foreign Donation Error:', error)
    redirect('/foreign-donate?error=Submission Failed')
  }

  redirect('/foreign-donate?success=true')
}
