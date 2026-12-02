export interface ICategory {
    id: number;
    categoryName: string;
}

export interface IDoctor {
    id: number;
    fullName: string;
    speciality: string;
    clinicId: number;
    image: string;
}

export interface IPatient {
    id: number;
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    email?: string;
    gender?: string;
    religion?: string;
}

export interface ISpeciality {
    id: number;
    title: string;
}

export interface IClinic {
    id: number;
    clinicName: string;
}

export interface IAppointment {
    id: number;
    title: string;
    patientId: number;
    clinicId: number;
    categoryId: number;
    doctorId: number;
    startTime: string;
    durationMinutes: number;
}

export interface IAppointmentSummary {
    patientFullName: string;
    doctorFullName: string;
    speciality: string;
    startTime: string;
    durationMinutes: string;
    email: string;
}

export interface IAppointmentState {
    message: string | null;
    summary: IAppointmentSummary | null;
}