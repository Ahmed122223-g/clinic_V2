"use client";
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

interface SummaryProps {
    open: boolean;
    handleClose: () => void;
    summary: {
        patientFullName: string;
        doctorFullName: string;
        speciality: string;
        startTime: string;
        durationMinutes: string;
        email: string;
    } | null;
}
export default function Summary({open, handleClose, summary}: SummaryProps) {
  return (    
    <Snackbar open={open} autoHideDuration={6000} onClose={handleClose} anchorOrigin={{horizontal: 'center',  vertical: 'bottom' }}>
    <Alert onClose={handleClose} severity="success" variant="filled" sx={{ width: '100%'}}>
        {summary ? (
            <>
            <h2 className='font-bold py-2 text-md'>Appointment Confirmed!</h2>
            <div className='space-y-1 text-sm text-orange-200'>
            <p><strong className=''>Patient: </strong>{summary.patientFullName}</p>
            <p><strong>Doctor: </strong>{summary.doctorFullName} - {summary?.speciality}</p>
            <p><strong>Date & Time: </strong>{new Date(summary.startTime).toLocaleString([], {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            })}</p>
            <p><strong>Duration: </strong>{summary.durationMinutes} minutes</p>
            </div>
            {summary?.email && (
            <div className='mt-3 p-2 rounded bg-white/10'>
            <p className="text-white text-sm">Appointment details have also been sent to: </p>
            <p className='font-semibold text-orange-100 break-words'> {summary.email}</p>
            </div>
            )}
            </>
        ) : (
        "Appointment successfully created!"
        )}
    </Alert>
    </Snackbar>
  );
}