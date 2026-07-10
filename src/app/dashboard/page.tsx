import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'

export default async function DashboardRedirect() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  const role = profile?.role || 'student'

  if (role === 'admin' || role === 'super_admin') {
    redirect('/dashboard/admin')
  } else if (role === 'collector') {
    redirect('/dashboard/collector')
  } else if (role === 'gulf_coordinator') {
    redirect('/dashboard/gulf')
  } else {
    redirect('/dashboard/student')
  }

  return null
}
