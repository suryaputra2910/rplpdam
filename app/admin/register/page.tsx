"use client";
import Link from "next/link";
const RegisterPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-3/6 p-8 bg-white rounded shadow-md">
            <h1 className="text-2xl font-bold mb-4 text-black">Admin Register</h1>
            <form>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2" htmlFor="username">Username</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="text" id="username" name="username" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="password" id="password" name="password" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2" htmlFor="password">Name</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="text" id="password" name="password" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2" htmlFor="password">Phone</label>
                    <input className="w-full p-2 border border-gray-300 rounded" type="text" id="password" name="password" />
                </div>
                 <div>
                    <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600" type="submit">Create account</button>
                <p className="mt-4 text-center text-gray-600">Already have an account?
                    <Link href="login" className="text-blue-500 hover-unerline">Login here</Link>
                </p>
                </div>
            </form>
        </div>
    </div>
  )
};
export default RegisterPage;