'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AUTH_API_URL, CLINIC_API_URL, SPECIALITY_API_URL } from '@/lib/constants';

interface SpecialityItem {
  id: number;
  title: string;
}

interface ClinicItem {
  id: number;
  clinicName: string;
}

/**
 * صفحة إنشاء حساب طبيب جديد (Doctor Registration Page)
 * تسمح للطبيب بإنشاء حسابه واختيار تخصصه وعيادته.
 */
export default function DoctorRegisterPage() {
  const router = useRouter();

  // 1. مدخلات النموذج (Form States)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialityId, setSpecialityId] = useState<number | ''>('');
  const [clinicId, setClinicId] = useState<number | ''>('');
  const [image, setImage] = useState('');

  // 2. قوائم التخصصات والعيادات المتاحة
  const [specialities, setSpecialities] = useState<SpecialityItem[]>([]);
  const [clinics, setClinics] = useState<ClinicItem[]>([]);

  // 3. حالات التحميل والرسائل
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // 4. جلب التخصصات والعيادات عند تحميل الصفحة
  useEffect(() => {
    async function loadOptions() {
      try {
        const [specRes, clinicRes] = await Promise.all([
          fetch(SPECIALITY_API_URL).catch(() => null),
          fetch(CLINIC_API_URL).catch(() => null),
        ]);

        if (specRes && specRes.ok) {
          const specData = await specRes.json();
          setSpecialities(specData || []);
          if (specData && specData.length > 0) {
            setSpecialityId(specData[0].id);
          }
        }

        if (clinicRes && clinicRes.ok) {
          const clinicData = await clinicRes.json();
          setClinics(clinicData || []);
          if (clinicData && clinicData.length > 0) {
            setClinicId(clinicData[0].id);
          }
        }
      } catch (err) {
        console.error('Failed to load form options:', err);
      }
    }
    loadOptions();
  }, []);

  // 5. دالة إرسال النموذج (Submit Registration)
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!specialityId || !clinicId) {
      setError('Please select both a speciality and a clinic.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${AUTH_API_URL}/doctor-register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          username: username.trim(),
          email: email.trim(),
          password: password,
          specialityId: Number(specialityId),
          clinicId: Number(clinicId),
          image: image.trim() || undefined,
        }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.message || 'Registration failed. Please try again.');
      }

      setSuccess('Account created successfully! Redirecting to dashboard...');

      // حفظ الجلسة في المتصفح
      localStorage.setItem('clinic_doctor_session', JSON.stringify(data));

      // التوجيه إلى لوحة التحكم بعد نجاح التسجيل
      setTimeout(() => {
        router.push('/doctor/dashboard');
      }, 1500);
    } catch (err: any) {
      console.error('Registration error:', err);
      setError(err?.message || 'Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-xl w-full space-y-8 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100">
        {/* رأس الصفحة */}
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-sm">
            🩺
          </div>
          <h2 className="mt-4 text-3xl font-extrabold text-gray-900">
            Doctor Registration
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Create your doctor account to manage your schedule and patient messages
          </p>
        </div>

        {/* تنبيهات الخطأ والنجاح */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm font-semibold">
            {success}
          </div>
        )}

        {/* نموذج التسجيل */}
        <form className="mt-6 space-y-5" onSubmit={handleRegister}>
          {/* الاسم الأول والأخير */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Ahmed"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Khaled"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>
          </div>

          {/* اسم المستخدم والبريد الإلكتروني */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Username *
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="dr.ahmed"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@clinic.eg"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              />
            </div>
          </div>

          {/* كلمة المرور */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password * (minimum 6 characters)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
            />
          </div>

          {/* التخصص والعيادة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Medical Speciality *
              </label>
              <select
                required
                value={specialityId}
                onChange={(e) => setSpecialityId(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
              >
                {specialities.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Clinic Location *
              </label>
              <select
                required
                value={clinicId}
                onChange={(e) => setClinicId(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white"
              >
                {clinics.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.clinicName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* الصورة الشخصية (اختياري) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Profile Photo URL <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm"
            />
          </div>

          {/* زر تأكيد التسجيل */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-base shadow-lg transition duration-200 mt-2"
          >
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </button>
        </form>

        {/* زر الانتقال لتسجيل الدخول ورابط الرئيسية */}
        <div className="text-center pt-6 border-t border-gray-100 flex flex-col items-center gap-3">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link
              href="/doctor/login"
              className="font-bold text-blue-600 hover:text-blue-800 hover:underline transition-colors"
            >
              Sign In to Doctor Portal →
            </Link>
          </p>

          <Link href="/" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
