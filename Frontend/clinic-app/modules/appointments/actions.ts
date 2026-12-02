'use server';
import { APPOINTMENT_API_URL, DOCTOR_API_URL, PATIENT_API_URL } from '@/lib/constants';
import { IAppointmentState } from '@/interfaces/types';

export async function addAppointment(
  prevState: IAppointmentState, 
  formData: FormData
): Promise<IAppointmentState> {
  try {
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const dateOfBirth = formData.get('dateOfBirth') as string;
    const emailRaw = formData.get('email') as string;
    const email = emailRaw?.trim() || null;
    const doctorId = formData.get('doctorId');
    const categoryId = formData.get('categoryId');
    const startTime = formData.get('startTime') as string;
    const durationMinutes = formData.get('durationMinutes') as string;

    if (!doctorId || !categoryId || !startTime || !durationMinutes) {
      return { message: 'Please fill all required fields.', summary: null };
    }

    const dateForm = new Date(dateOfBirth);

    const patientsRes = await fetch(PATIENT_API_URL, { cache: "no-store"});
    if(!patientsRes.ok) {
      return { message: 'Failed to fetch patients', summary: null}
    }
    
    const patients = await patientsRes.json();

    let patient = patients.find((p: any) => {
      const dbDate = new Date(p.dateOfBirth);
      return (
      p.firstName.trim().toLowerCase() === firstName.trim().toLowerCase() &&
      p.lastName.trim().toLowerCase() === lastName.trim().toLowerCase() &&
      dbDate.getFullYear() === dateForm.getFullYear() &&
      dbDate.getMonth() === dateForm.getMonth() &&
      dbDate.getDate() === dateForm.getDate()
      );
    });

    if(patient) {
      if(email && patient.email == null) {
        const updateBody = {
          Id: patient.id,
          FirstName: patient.firstName,
          LastName: patient.lastName,
          Email: email,
          DateOfBirth: patient.dateOfBirth
        }
        const updateRes = await fetch(`${PATIENT_API_URL}/${patient.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateBody)
        });
        if (!updateRes.ok) {
          const errorText = await updateRes.text();
          console.error("Failed to update patient email", errorText);
        } else {
          patient = { ...patient, email: email};
        }
      }
    }
    
    if(!patient) {
      const patientRes = await fetch(PATIENT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, dateOfBirth, email})
      });

      if(!patientRes.ok) {
        const errorData = await patientRes.json().catch(() => null);
        let errorMessage = 'Failed to add a patient.';
        if (typeof errorData === 'string') {
          errorMessage = errorData;
        } else if(errorData?.errors) {
          const key = Object.keys(errorData.errors)[0];
          errorMessage = errorData.errors[key][0];
        } else if (errorData?.title){
          errorMessage = errorData.title;
        }
        return { message: errorMessage, summary: null};
      }
      patient = await patientRes.json();
    }

    // Fetching doctors to get their speciality and clinic
    const doctorRes = await fetch(`${DOCTOR_API_URL}/${doctorId}`, { cache: "no-store"});
    if(!doctorRes.ok){
      return { message: 'Failed to fetch doctors', summary: null};
    }
    const doctor = await doctorRes.json();
    
    const appointmentRes = await fetch(APPOINTMENT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json" },
        body: JSON.stringify( {
        title: `Appointment with Dr. ${doctor.fullName}`,
        patientId: patient.id,
        clinicId: doctor.clinicId,
        categoryId: Number(categoryId),
        doctorId: Number(doctorId),
        startTime,
        durationMinutes: Number(durationMinutes)
      })
    });

    if(!appointmentRes.ok) {
      const errorData = await appointmentRes.json().catch(() => null);
      let errorMessage = 'Failed to add an appointment.';
      if (typeof errorData === 'string') {
        errorMessage = errorData;
      } else if (errorData?.errors) {
        const key = Object.keys(errorData.errors)[0];
        errorMessage = errorData.errors[key][0];
      } else if (errorData?.title) {
        errorMessage = errorData.title;
      }
      return { message: errorMessage, summary: null};
    }
    
    return {
      message: null,
      summary: {
        patientFullName: `${patient.firstName} ${patient.lastName}`,
        doctorFullName: `${doctor.fullName}`,
        speciality: doctor.speciality,
        startTime: startTime,
        durationMinutes: durationMinutes,
        email: patient.email,
      }
    };
  } catch (error: any) {
    console.error("Unhandled error in addAppointment:", error);
    return {
      message: error?.message || 'Failed to connect to the server. Please ensure the backend is running and try again.',
      summary: null
    };
  }
}
