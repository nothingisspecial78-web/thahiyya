import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) return new Response('Unauthorized', { status: 401 })

  // Check role
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', session.user.id).single()
  if (profile?.role !== 'admin' && profile?.role !== 'super_admin') return new Response('Unauthorized', { status: 401 })

  const formData = await request.formData()
  const donationId = formData.get('donation_id')

  if (!donationId) return new Response('Bad Request', { status: 400 })

  // Generate Receipt No (Format: REC-YYYY-XXXX)
  const year = new Date().getFullYear()
  const { count } = await supabase.from('receipts').select('*', { count: 'exact', head: true })
  const nextNumber = ((count || 0) + 1).toString().padStart(4, '0')
  const receiptNo = `REC-${year}-${nextNumber}`

  // 1. Update Donation
  const { error: updateError } = await supabase
    .from('donations')
    .update({ 
      payment_status: 'verified',
      verified_by: session.user.id,
      verified_at: new Date().toISOString(),
      receipt_no: receiptNo
    })
    .eq('id', donationId)
    .select('receipt_no')
    .single()

  if (updateError) {
    console.error('Verify error:', updateError)
    return new Response('Error verifying', { status: 500 })
  }

  // 2. Insert Receipt
  const { error: receiptError } = await supabase
    .from('receipts')
    .insert({
      donation_id: donationId,
      receipt_no: receiptNo,
      receipt_type: 'domestic' // or foreign based on donation, simplified here
    })

  if (receiptError) {
      console.error('Receipt error:', receiptError)
      // Soft fail, we updated the donation at least
  }

  redirect('/dashboard/admin')
}
