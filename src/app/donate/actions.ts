'use server'

import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export async function submitDomesticDonation(formData: FormData) {
  const supabase = await createClient()
  
  const donationData = {
    donor_type: 'local_donor',
    donor_name: formData.get('donor_name') as string,
    admission_no: formData.get('admission_no') as string,
    phone: formData.get('phone') as string,
    campaign_id: formData.get('campaign_id') as string,
    amount: parseFloat(formData.get('amount') as string),
    amount_in_inr: parseFloat(formData.get('amount') as string),
    payment_method: formData.get('payment_method') as string,
    transaction_id: formData.get('transaction_id') as string,
    notes: formData.get('notes') as string,
    payment_status: 'pending',
  }

  const { error } = await supabase.from('donations').insert([donationData])

  if (error) {
    console.error('Donation Error:', error)
    redirect('/donate?error=Submission Failed')
  }

  redirect('/donate?success=true')
}
