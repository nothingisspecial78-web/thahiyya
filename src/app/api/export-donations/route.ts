import { createClient } from '@/lib/supabaseServer'

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) return new Response('Unauthorized', { status: 401 })
  
  const { data: profile } = await supabase.from('profiles').select('role, gulf_chapter_id').eq('id', session.user.id).single()
  
  if (!profile || (profile.role !== 'admin' && profile.role !== 'super_admin' && profile.role !== 'gulf_coordinator')) {
    return new Response('Unauthorized', { status: 401 })
  }

  let query = supabase.from('donations').select('*').order('created_at', { ascending: false })

  // If gulf coordinator, only export their chapter's data
  if (profile.role === 'gulf_coordinator') {
    query = query.eq('gulf_chapter_id', profile.gulf_chapter_id)
  }

  const { data: donations } = await query

  if (!donations || donations.length === 0) {
    return new Response('No data to export', { status: 404 })
  }

  // Create CSV String
  const headers = ['Receipt No', 'Donor Name', 'Amount', 'Currency', 'Exchange Rate', 'Amount (INR)', 'Status', 'Date']
  const rows = donations.map(d => [
    d.receipt_no || 'N/A',
    d.donor_name,
    d.amount,
    d.currency,
    d.exchange_rate,
    d.amount_in_inr,
    d.payment_status,
    new Date(d.created_at).toLocaleDateString()
  ])

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n')

  return new Response(csvContent, {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': `attachment; filename="donations_export_${new Date().toISOString().split('T')[0]}.csv"`
    }
  })
}
