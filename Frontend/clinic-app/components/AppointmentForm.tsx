"use client";
import { addAppointment } from '@/modules/appointments/actions';
import { useFormState } from 'react-dom';
import React, { useEffect, useState, useRef } from 'react';
import Input from './Input';
import Button from './Button';
import { IDoctor, IAppointmentState, ICategory } from '@/interfaces/types';
import "react-datepicker/dist/react-datepicker.css";
import dayjs, { Dayjs } from "dayjs";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDateTimePicker } from '@mui/x-date-pickers/DesktopDateTimePicker';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Summary from './Summary';
import Image from 'next/image';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const initialState: IAppointmentState = { message: null, summary: null };

export default function AppointmentForm({doctors = [], categories = []}: {doctors?: IDoctor[], categories?: ICategory[]}) {
  const [state, formAction] = useFormState(addAppointment, initialState);
  const [startTime, setStartTime] = useState<Dayjs | null>(dayjs());
  const [dateOfBirth, setDateOfBirth] = useState<Dayjs | null>(dayjs());
  const [open, setOpen] = React.useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<any | null>(null);

  useEffect(() => {
    if(state?.summary) {
      setOpen(true);
      formRef.current?.reset();
      setStartTime(dayjs());
      setDateOfBirth(dayjs());
      setSelectedDoctor(null);
      setSelectedCategory(null);
      setSelectedDuration(null);
    }
  }, [state?.summary]);
  
  const handleClose = () => setOpen(false);

  return (
  <section className="w-full py-12">
    <div className='flex justify-center w-full'>
      <form ref={formRef} action={formAction} className='w-full max-w-lg md:max-w-xl space-y-4 p-6 border border-green-700 rounded-lg bg-white shadow-lg'>
        <div className='flex items-center justify-center p-2'>
          <div className='w-full'>
            <p className='text-2xl text-center text-white font-bold p-4 bg-gradient-to-r from-background-light via-green-500 to-background-dark border rounded'>Schedule Appointment</p>
          </div>
        </div>
        <div className='grid grid-cols-2 gap-6 pt-4'>
          <Input
          id="firstName"
          type="text"
          name="firstName"
          label='First Name'
          placeholder="Your First Name"
          className='w-full border rounded p-2'
          required
        />
        <Input
          id="lastName"
          type="text"
          name="lastName"
          label='Last Name'
          placeholder="Your Last Name"
          className='w-full border rounded p-2'
          required
        />
        </div>

        <div className='flex items-center justify-between gap-6'>
          <label className='text-gray-700 w-1/2'>Date of Birth</label>
          <div className='w-9/10'>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker 
            label="Date of birth"
            value={dateOfBirth}
            onChange={(newValue) => setDateOfBirth(newValue)}
            slotProps={ {textField: {required: true}}}
            className='border hover:border-secondary'
            />
          <Input
          id="dateOfBirth"
          type="hidden"
          name="dateOfBirth"
          value={dateOfBirth ? dateOfBirth.format("YYYY-MM-DD") : ""}
        />
          </LocalizationProvider>
          </div>
        </div>

        <div className='flex items-center justify-between gap-6'>
          <label htmlFor='email' className='text-gray-700 w-1/3'>Email <span className='text-gray-400 text-sm'>(optional)</span></label>
          <div className='w-2/3'>
          <Input
          id="email"
          name="email"
          type='email'
          placeholder="example@example.com"
          className='mt-0'
        />
        <p className='text-xs text-gray-500'>We will send a confirmation here if provided</p>
          </div>
        </div>

        <div className='flex items-center justify-between gap-6'>
          <label htmlFor='doctorId' className='text-gray-700 w-1/3'>Select an available doctor</label>
          <Autocomplete
          id="doctorId"
          value={selectedDoctor}
          options={(doctors || []).map((doctor)=> {
            return {
              id: doctor.id, 
              label: `${doctor.fullName} - ${doctor.speciality}`,
              image: doctor.image
            }
            })}
            renderInput={(params) => ( <TextField {...params} label="Choose doctor" size='small' required />)}
            renderOption={(props, option) => (
              <li {...props} key={option.id} className='flex items-center gap-2 p-2 border-b last:border-none hover:bg-gray-100 cursor-pointer'>
                <Image
                  src={option.image || "/doctor-icon.svg"}
                  alt={option.label}
                  width={50}
                  height={50}
                  unoptimized
                  className='rounded-full object-cover my-2 mx-2 w-12 h-12 flex-shrink-0'
                />
                <div className='flex flex-col'>
                  <p className='mr-2'>{option.label}</p>
                </div>
              </li>
            )}
            className='w-2/3'
            onChange={(event, value) => {
              setSelectedDoctor(value);
              const input = document.getElementById("doctor-input") as HTMLInputElement;
              input.value = value ? value.id.toString() : "";
            }}
          />
          <input data-testid="doctorId" type="hidden" id="doctor-input" name="doctorId" />
        </div>

        <div className='flex items-center justify-between gap-6'>
          <label htmlFor='categoryId' className='text-gray-700 w-1/2'>Reason for visit</label>
          <Autocomplete
          id="categoryId"
          value={selectedCategory}
          options={(categories || []).map((category)=> {
            return {
            id: category.id,
            label: `${category.categoryName}`
          }
          })}
            renderInput={(params) => ( <TextField {...params} label="Choose type" size='small' required />)}
            className='w-2/3'
            onChange={(event, value) => {
              setSelectedCategory(value);
              const input = document.getElementById("category-input") as HTMLInputElement;
              input.value = value ? value.id.toString() : "";
            }}
          />
          <input data-testid="categoryId" type="hidden" id="category-input" name="categoryId" />
        </div>


        <div className='flex items-center justify-between gap-4'>
          <p className='mb-6 text-gray-700 w-1/2'>Select Date and Time</p>
          <div className='w-9/10'>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DesktopDateTimePicker 
            label="Date & Time"
            value={startTime}
            onChange={(newValue) => setStartTime(newValue)}
            slotProps={ {textField: {required: true}}}
            className='hover:border-secondary'
            />
          <Input
          id="startTime"
          type="hidden"
          name="startTime"
          value={startTime ? startTime.format("YYYY-MM-DDTHH:mm") : ""}
        />
          </LocalizationProvider>
          </div>
        </div>
  
        <div className='flex items-center justify-between gap-6'>
          <label htmlFor='durationMinutes' className='w-1/2 text-gray-700'>Appointment Duration</label>
          <div className='w-2/3'>
          <Autocomplete
          id="durationMinutes"
          value={selectedDuration}
          options={[...Array(2)].map((_, i)=> {
              const value = 30 + i * 15;
              return {
            id: value,
            label: value === 30 ? `${value} min - Standard` : `${value} min - Extended`
          }
          })}
            renderInput={(params) => (
            <TextField {...params} label="Select duration" size='small' required/>)}
           
            onChange={(event, value) => {
              setSelectedDuration(value);
              const input = document.getElementById("duration-input") as HTMLInputElement;
              input.value = value ? value.id.toString() : "";
            }}
          />
          <input type="hidden" id="duration-input" name="durationMinutes"/>
          <p className='text-xs text-gray-500 mt-2'>Typical durations: Check Up / Follow Up - 30 min, Consultation / Other - 45 min</p>
          </div>
        </div>

        <div className='text-center pt-4'>
        <Button type='submit' variant="green">Book now</Button>
        </div>
        {state?.message && (
          <div className="bg-red-100 border border-red-400 text-red-700 rounded-md text-sm px-4 py-2">{state.message}</div>
        )}
        <div>
          {state?.summary && (
          <Summary
          open={open}
          handleClose={handleClose}
          summary={state?.summary}/>
          )}
        </div>
      </form>
    </div>
  </section>
  );
}