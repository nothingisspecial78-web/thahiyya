import { signup } from '../login/actions'

export default function SignupPage() {
  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <div>
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-navy-900">
            Create an Account
          </h2>
        </div>
        <form className="mt-8 space-y-4" action={signup}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Full Name</label>
              <input name="full_name" type="text" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input name="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input name="phone" type="tel" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input name="password" type="password" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700">Requested Role</label>
              <select name="role" required className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm">
                <option value="student">Student / Local Donor</option>
                <option value="collector">Collector / Student Rep</option>
                <option value="gulf_coordinator">Gulf Coordinator</option>
                <option value="foreign_donor">Foreign Donor</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Admission No. (Students)</label>
              <input name="admission_no" type="text" className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Country (Foreign/Gulf)</label>
              <input name="country" type="text" className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-emerald-600 sm:text-sm" />
            </div>
          </div>

          <div className="pt-4">
            <button type="submit" className="group relative flex w-full justify-center rounded-md bg-emerald-600 py-3 px-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-md">
              Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
