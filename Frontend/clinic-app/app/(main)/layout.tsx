import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="h-20 bg-background-dark">
        <PageHeader />
      </div>
      <div className="flex-1">
        <div className="h-full mx-auto">{children}</div>
      </div>
      <div className="h-auto bg-background-dark">
        <PageFooter />
      </div>
    </div>
  );
}

