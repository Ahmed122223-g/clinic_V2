const BASE_API_URL = process.env.NEXT_PUBLIC_BASE_API_URL || 'http://localhost:5289';

export const APPOINTMENT_API_URL = `${BASE_API_URL}/api/Appointments`;
export const CATEGORY_API_URL = `${BASE_API_URL}/api/Categories`;
export const CLINIC_API_URL = `${BASE_API_URL}/api/Clinics`;
export const DOCTOR_API_URL = `${BASE_API_URL}/api/Doctors`;
export const GENDER_API_URL = `${BASE_API_URL}/api/Genders`;
export const PATIENT_API_URL = `${BASE_API_URL}/api/Patients`;
export const SPECIALITY_API_URL = `${BASE_API_URL}/api/Specialities`;
export const AUTH_API_URL = `${BASE_API_URL}/api/Auth`;
export const CONTACT_MESSAGE_API_URL = `${BASE_API_URL}/api/ContactMessages`;
