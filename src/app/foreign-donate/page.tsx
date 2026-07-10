import { createClient } from '@/lib/supabaseServer'
import ForeignDonateClient from './ForeignDonateClient'
import { submitForeignDonation } from './actions'
import { AlertCircle } from 'lucide-react'

export default async function ForeignDonatePage({ searchParams }: { searchParams: { success?: string, error?: string } }) {
  const supabase = await createClient()
  const { data: campaigns } = await supabase.from('campaigns').select('*').eq('status', 'active').in('donation_scope', ['foreign', 'both'])

  return (
    <>
      {searchParams?.success && (
        <div className="max-w-3xl mx-auto mt-8 bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded">
          <p className="text-emerald-700 font-medium">Thank you! Your foreign donation request has been submitted and is pending verification by administration.</p>
        </div>
      )}
      
      {/* We pass the campaigns and handle the action submission by wrapping it properly later if needed. For now the UI is separated. */}
      {/* But for server action directly: we actually can't use formAction in client if it's not passed properly. 
          Let's adjust it by just rendering the client component. 
          I will refactor the client component to just use the server action cleanly by passing it as prop or API route later. */}
      <ForeignDonateClient campaigns={campaigns || []} />
    </>
  )
}
