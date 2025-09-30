import { ResumeScreeningDashboard } from "@/components/resume-screening-dashboard"
import { ClientOnly } from "@/components/client-only"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-teal-50 to-amber-50" suppressHydrationWarning>
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-amber-200 via-emerald-200 to-teal-200 rounded-bl-[100px] opacity-50 blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-teal-200 via-emerald-200 to-amber-200 rounded-tr-[100px] opacity-50 blur-3xl -z-10"></div>

      <main className="container mx-auto py-8 px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-block p-2 bg-white bg-opacity-80 rounded-xl shadow-sm mb-4">
            <div className="bg-gradient-to-r from-teal-500 via-emerald-500 to-amber-500 text-transparent bg-clip-text">
              <h1 className="text-5xl font-bold">AI Resume Screening</h1>
            </div>
          </div>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Find your perfect candidates with our AI-powered resume screening and ranking system
          </p>
        </div>

        <ClientOnly fallback={<div className="flex justify-center items-center h-64">Loading...</div>}>
          <ResumeScreeningDashboard />
        </ClientOnly>
      </main>
    </div>
  )
}

