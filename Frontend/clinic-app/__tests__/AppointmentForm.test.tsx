import { render, screen, fireEvent } from "@testing-library/react";
import { IDoctor, ICategory } from '@/interfaces/types';
import "@testing-library/jest-dom";
import AppointmentForm from "@/components/AppointmentForm";

jest.mock("@/modules/appointments/actions", () => ({
    addAppointment: jest.fn(),
}));
const mockFormAction = jest.fn();

jest.mock("react-dom", () => {
    const actual = jest.requireActual("react-dom");
    return {
        ...actual,
        useFormState: (action: any, initialState: any) => [initialState,'/mock-action']
    };
});

 const doctors: IDoctor[] = [
        {
            id: 1,
            fullName: "John Doe",
            speciality: "Dermatology",
            clinicId: 1,
            image: ""
        },
        {
            id: 2,
            fullName: "Richard Smith",
            speciality: "Emergency medicine",
            clinicId: 1,
            image: ""
        }
    ];
    const categories: ICategory[] = [
        {
            id: 1,
            categoryName: "Check Up"
        },
        {
            id: 2,
            categoryName: "Follow Up"
        },
        {
            id: 3,
            categoryName: "Consultation"
        },
        {
            id: 4,
            categoryName: "Other"
        }
    ];

describe("AppointmentForm component", () => {

    it("renders form title", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);

        expect(screen.getByText("Schedule Appointment")).toBeInTheDocument();
    });
    it("renders categories", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);
        const catInput = screen.getByRole('combobox', {name: /Choose type/i});
        fireEvent.mouseDown(catInput);

        fireEvent.click(screen.getByText("Check Up"));
        const hiddenInput = screen.getByTestId("categoryId");

        expect(hiddenInput).toHaveValue("1");
    })

    it("renders the Book now button", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);

        expect(screen.getByRole("button", {name: "Book now"})).toBeInTheDocument();
    });

    it("updates firstName input", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);
        const firstNameInput = screen.getByPlaceholderText("Your First Name");

        fireEvent.change(firstNameInput, {target: {value: "Anne"}});
        
        expect(firstNameInput).toHaveValue("Anne");
    });
    it("updates lastName input", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);
        const lastNameInput = screen.getByPlaceholderText("Your Last Name");

        fireEvent.change(lastNameInput, {target: {value: "Larsen"}});
        
        expect(lastNameInput).toHaveValue("Larsen");
    });

    it("updates hidden doctorId input", () => {
        render(<AppointmentForm doctors={doctors} categories={categories}/>);
        const doctorInput = screen.getByRole('combobox', {name: /Choose doctor/i});
        fireEvent.mouseDown(doctorInput);

        fireEvent.click(screen.getByText("John Doe - Dermatology"));

        const hiddenInputdoc = screen.getByTestId("doctorId");
        expect(hiddenInputdoc).toHaveValue("1");
    });
})