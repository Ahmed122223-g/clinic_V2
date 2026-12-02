'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { APPOINTMENT_API_URL, CONTACT_MESSAGE_API_URL } from '@/lib/constants';

// ============================================================
// 1. تعريف واجهات البيانات (TypeScript Interfaces)
// ============================================================

// بيانات جلسة الطبيب المحفوظة بعد تسجيل الدخول
interface DoctorSession {
  id: number;
  fullName: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  speciality: string;
  clinicName: string;
  clinicId: number;
  image?: string;
}

// بيانات الموعد أو الكشف المحجوز
interface AppointmentItem {
  id: number;
  title: string;
  patientName: string;
  patientId: number;
  patientEmail?: string;
  clinicName: string;
  categoryName: string;
  startTime: string;
  durationMinutes: number;
}

// بيانات رسالة المريض الواردة من صفحة اتصل بنا
interface MessageItem {
  id: number;
  firstName: string;
  lastName: string;
  patientFullName: string;
  email: string;
  message: string;
  doctorId: number;
  doctorName: string;
  createdAt: string;
}

/**
 * لوحة تحكم الطبيب (Doctor Dashboard)
 * تعرض كشوفات الطبيب والرسائل الواردة من المرضى مع ميزة التحديث التلقائي المباشر (Real-time Sync).
 */
export default function DoctorDashboardPage() {
  const router = useRouter();

  // 2. الحالات (States)
  const [doctor, setDoctor] = useState<DoctorSession | null>(null);
  const [activeTab, setActiveTab] = useState<'appointments' | 'messages'>('appointments');
  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // 3. دالة جلب بيانات الطبيب من الـ API (الكشوفات + الرسائل)
  const loadDoctorData = useCallback(async (doctorId: number, showSpinner = true) => {
    if (showSpinner) setLoading(true);
    try {
      // جلب المواعيد المحجوزة لهذا الطبيب
      const appRes = await fetch(`${APPOINTMENT_API_URL}/doctor/${doctorId}`, { cache: 'no-store' });
      if (appRes.ok) {
        const appData = await appRes.json();
        setAppointments(appData || []);
      }

      // جلب الرسائل الموجهة لهذا الطبيب
      const msgRes = await fetch(`${CONTACT_MESSAGE_API_URL}/doctor/${doctorId}`, { cache: 'no-store' });
      if (msgRes.ok) {
        const msgData = await msgRes.json();
        setMessages(msgData || []);
      }
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching doctor data:', err);
    } finally {
      if (showSpinner) setLoading(false);
    }
  }, []);

  // 4. التحقق من تسجيل دخول الطبيب وقراءة الجلسة من localStorage
  useEffect(() => {
    const sessionStr = localStorage.getItem('clinic_doctor_session');
    if (!sessionStr) {
      router.push('/doctor/login');
      return;
    }

    try {
      const parsed: DoctorSession = JSON.parse(sessionStr);
      setDoctor(parsed);
      loadDoctorData(parsed.id, true);
    } catch {
      localStorage.removeItem('clinic_doctor_session');
      router.push('/doctor/login');
    }
  }, [router, loadDoctorData]);

  // 5. التحديث التلقائي كل 5 ثوانٍ لظهور الحجوزات والرسائل الجديدة فوراً
  useEffect(() => {
    if (!doctor) return;

    // تشغيل الـ Polling كل 5 ثوانٍ
    const interval = setInterval(() => {
      loadDoctorData(doctor.id, false);
    }, 5000);

    // تحديث البيانات فور عودة المستخدم لنافذة المتصفح
    const onFocus = () => loadDoctorData(doctor.id, false);
    window.addEventListener('focus', onFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
    };
  }, [doctor, loadDoctorData]);

  // 6. دالة تسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem('clinic_doctor_session');
    router.push('/doctor/login');
  };

  // شاشة الانتظار أثناء التحقق من الجلسة
  if (!doctor) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-500">Verifying session...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* بانر معلومات الطبيب */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-blue-500 shadow-md flex-shrink-0">
              <Image
                src={doctor.image || '/doctor-icon.svg'}
                alt={doctor.fullName}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                  Dr. {doctor.fullName}
                </h1>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                  Verified Doctor
                </span>
              </div>
              <p className="text-blue-600 font-semibold text-base mt-1">
                {doctor.speciality}
              </p>
              <p className="text-gray-600 text-sm mt-0.5">
                🏥 {doctor.clinicName} &nbsp;|&nbsp; ✉️ {doctor.email}
              </p>
            </div>
          </div>

          {/* أزرار التحديث وتسجيل الخروج */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => loadDoctorData(doctor.id, true)}
              className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-300 hover:bg-gray-100 text-gray-700 transition-colors flex items-center gap-1.5"
            >
              <span>🔄</span>
              <span>Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 transition-colors flex items-center gap-1.5"
            >
              <span>🚪</span>
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* مؤشر التحديث التلقائي والتبويبات */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab('appointments')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === 'appointments'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>📅</span>
              <span>Scheduled Appointments</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === 'appointments' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                {appointments.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('messages')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === 'messages'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <span>✉️</span>
              <span>Patient Messages</span>
              <span className={`px-2 py-0.5 rounded-full text-xs ${
                activeTab === 'messages' ? 'bg-blue-700 text-white' : 'bg-gray-100 text-gray-700'
              }`}>
                {messages.length}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>Live auto-syncing (Updated {lastUpdated.toLocaleTimeString()})</span>
          </div>
        </div>

        {/* محتوى التبويبات */}
        {loading ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
            <div className="inline-block animate-spin text-3xl mb-3">⏳</div>
            <p className="text-gray-500 font-medium">Loading your data...</p>
          </div>
        ) : activeTab === 'appointments' ? (
          /* تبويب المواعيد */
          appointments.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-lg font-bold text-gray-800">No appointments scheduled</h3>
              <p className="text-gray-500 text-sm mt-1">
                New patient appointments booked online will automatically appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {appointments.map((app) => (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition-shadow space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded-full border border-green-200">
                        {app.categoryName}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">
                        {app.title}
                      </h3>
                    </div>
                    <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg font-medium">
                      ⏱️ {app.durationMinutes} mins
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 border-t border-gray-100 pt-3">
                    <p className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">Patient:</span>
                      <span>{app.patientName}</span>
                    </p>

                    {app.patientEmail && (
                      <p className="flex items-center gap-2">
                        <span className="font-semibold text-gray-800">Email:</span>
                        <a href={`mailto:${app.patientEmail}`} className="text-blue-600 hover:underline">
                          {app.patientEmail}
                        </a>
                      </p>
                    )}

                    <p className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">Clinic:</span>
                      <span>{app.clinicName}</span>
                    </p>

                    <p className="flex items-center gap-2">
                      <span className="font-semibold text-gray-800">Date & Time:</span>
                      <span className="text-blue-600 font-medium">
                        {new Date(app.startTime).toLocaleString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          /* تبويب الرسائل */
          messages.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="text-lg font-bold text-gray-800">No messages yet</h3>
              <p className="text-gray-500 text-sm mt-1">
                Messages sent by patients from the Contact Us page will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 transition-shadow space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm">
                        {msg.firstName[0]}
                        {msg.lastName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">
                          {msg.patientFullName || `${msg.firstName} ${msg.lastName}`}
                        </h4>
                        <a
                          href={`mailto:${msg.email}`}
                          className="text-xs text-blue-600 hover:underline"
                        >
                          {msg.email}
                        </a>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(msg.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm whitespace-pre-wrap leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {msg.message}
                  </p>

                  <div className="flex justify-end pt-1">
                    <a
                      href={`mailto:${msg.email}?subject=Reply to your inquiry regarding Dr. ${doctor.fullName}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      <span>✉️</span>
                      <span>Reply via Email</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </main>
  );
}
