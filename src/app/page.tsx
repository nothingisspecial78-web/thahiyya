import Link from 'next/link'
import { ArrowRight, Globe, IndianRupee } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-navy-900 tracking-tight mb-6">
          Support Our Future
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Contribute to student funds, library expansion, department upgrades, and charity initiatives. Together, we can build a better tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link href="/donate" className="group flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <IndianRupee className="mr-2 w-6 h-6" />
            Domestic Donation
            <ArrowRight className="ml-2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          
          <Link href="/foreign-donate" className="group flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-navy-800 hover:bg-navy-900 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Globe className="mr-2 w-6 h-6" />
            Foreign / Gulf Donation
            <ArrowRight className="ml-2 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>
        
        <div className="mt-16 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-left">
          <h2 className="text-2xl font-bold text-navy-900 mb-4">Current Active Campaigns</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-emerald-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Library Expansion Fund 2026</h3>
              <p className="text-gray-600">Target: ₹5,00,000</p>
            </div>
            <div className="border-l-4 border-gold-500 pl-4 py-2">
              <h3 className="font-semibold text-lg">Computer Science Dept Upgrade</h3>
              <p className="text-gray-600">Target: ₹10,00,000</p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/campaigns" className="text-emerald-600 font-semibold hover:underline">
              View all campaigns &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
