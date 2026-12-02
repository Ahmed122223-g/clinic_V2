import { DOCTOR_API_URL, CATEGORY_API_URL } from '@/lib/constants';
import AppointmentForm from '@/components/AppointmentForm';
import { ICategory, IDoctor } from '@/interfaces/types';

async function getDoctors() {
  try {
    const response = await fetch(DOCTOR_API_URL, { cache: "no-store"});
    if(!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch doctors");
    return [];
  }
}
async function getCategories() {
  try {
    const response = await fetch(`${CATEGORY_API_URL}`, { cache: "no-store"});
    if(!response.ok) return [];
    return await response.json();
  } catch (error) {
     console.error("Failed to fetch categories");
     return [];
  }
}

async function Book() {
  const doctors: IDoctor[] = await getDoctors();
  const categories: ICategory[] = await getCategories();
  return (
     <main className='min-h-screen'>
      <div>
        <AppointmentForm doctors={doctors} categories={categories}/>
      </div>
    </main>
    );
  }
  
export default Book;