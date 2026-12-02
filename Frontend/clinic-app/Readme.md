## About The Project

This is the frontend for the **Clinic Booking System**, built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Material UI** library. It communicates with the Backend API to allow patients to book appointments and search for doctors.

It also integrates Google Maps API to display a clinic location.

> [!TIP]
> To use Google Maps features, you will need a valid Google Maps API KEY.
> See the `.env.example` file to correctly place your API KEY.

## How To Run The Application

Follow these steps to set up and run the frontend locally:

1. Navigate to the project folder:

```
cd "Frontend/clinic-app"
```

2. Install dependencies:

```
npm install
```

3. Set up your .env.local file (see .env.example):

```
NEXT_PUBLIC_BASE_API_URL=http://localhost:5289
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = YOUR_GOOGLE_API_KEY
```

4. Run the application:

```
npm run dev
```

## Requirements

- Next.js 14.x
- Backend API running locally on http://localhost:5289
- Google Maps API Key

## Testing

This project uses Jest and React Testing Library for component testing.

```
npm test
```
