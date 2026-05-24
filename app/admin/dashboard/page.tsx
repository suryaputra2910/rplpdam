import GetMeApi from "@/services/getMe"
import { redirect } from "next/navigation"

const DashboardPage = async () => {
  let nama = ""
  let role = ""

  const response = await GetMeApi()

  if (!response.status) {

  } else {
    nama = response?.data?.name || ""
    role = response?.data?.role || ""
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back, <span className="">{nama}</span>
          </p>
        </div>


        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">

          {/* Top */}
          <div className="bg-gray-900 px-6 py-5">
            <h2 className="text-2xl font-bold text-white">
              Informasi Admin
            </h2>
            <p className="text-gray-300 text-sm mt-1">
              Data akun administrator
            </p>
          </div>

  
          <div className="p-6 grid md:grid-cols-2 gap-6">

            <div>
              <p className="text-sm text-gray-500 mb-2">
                Nama Admin
              </p>

              <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900">
                {nama}
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">
                Role
              </p>

              <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900 capitalize">
                {role}
              </div>
            </div>

            <div className="md:col-span-2">
              <p className="text-sm text-gray-500 mb-2">
                Team
              </p>

              <div className="bg-gray-100 border border-gray-200 rounded-2xl px-4 py-4 text-gray-900">
                putra surya
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage