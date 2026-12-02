'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AUTH_API_URL } from '@/lib/constants';
import Link from 'next/link';

/**
 * صفحة تسجيل دخول الأطباء (Doctor Login Page)
 * تسمح للطبيب بتسجيل الدخول باستخدام اسم المستخدم أو البريد الإلكتروني وكلمة المرور.
 */
export default function DoctorLoginPage() {
  const router = useRouter();

  // 1. حالات النموذج (Form States)
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 2. دالة إرسال النموذج (Submit Handler)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // إرسال طلب تسجيل الدخول للـ API
      const res = await fetch(`${AUTH_API_URL}/doctor-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usernameOrEmail: usernameOrEmail.trim(),
          password: password,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || 'Invalid username or password.');
      }

      // حفظ بيانات الجلسة في المتصفح (localStorage)
      localStorage.setItem('clinic_doctor_session', JSON.stringify(data));

      // التوجيه إلى لوحة تحكم الطبيب
      router.push('/doctor/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err?.message || 'Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        {/* رأس الصفحة */}
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">
            👨‍⚕️
          </div>
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
            Doctor Portal
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to access your appointments and patient messages
          </p>
        </div>

        {/* عرض رسالة الخطأ إن وجدت */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {/* فورم تسجيل الدخول */}
        <form className="mt-8 space-y-5" onSubmit={handleLogin}>
          {/* حقل اسم المستخدم أو البريد الإلكتروني */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Username or Email
            </label>
            <input
              type="text"
              required
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
              placeholder="Enter Username or Email"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
            />
          </div>

          {/* حقل كلمة المرور */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800"
            />
          </div>

          {/* زر تسجيل الدخول */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-base shadow-lg transition duration-200"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* رابط العودة للرئيسية */}
        <div className="text-center pt-4 border-t border-gray-100">
          <Link href="/" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
