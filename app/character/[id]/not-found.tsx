import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-2xl text-blue-200 mb-8">الشخصية غير موجودة</p>
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-xl font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg"
        >
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
