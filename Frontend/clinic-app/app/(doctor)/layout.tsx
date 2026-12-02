export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // No Nav or Footer — doctor-only area
  return <>{children}</>;
}
