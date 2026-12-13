import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import MotionInit from '@/components/MotionInit';
import { fetchServices } from '@/lib/queries';

export const metadata = {
  title: 'beel — We build software for the future.',
  description: 'We build software for the future. Custom Enterprise Software Systems • AI • Cloud • Automation • Web • Mobile.',
  icons: {
    icon: '/beel-logo.png'
  }
};

export default async function RootLayout({ children }) {
  const services = await fetchServices();

  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <MotionInit />
        <main id="main">{children}</main>
        <SiteFooter services={services} />
      </body>
    </html>
  );
}
