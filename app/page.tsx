import type { Metadata } from 'next';
import { LaunchCountdown } from '@/components/launch/LaunchCountdown';

export const metadata: Metadata = {
  title: 'Ketivee Zepra Day | ZepraBrowser 0.1.0-beta, 1 January 2027',
  description: 'Counting down to Zepra Browser 0.1.0-beta, a Linux browser with its own engine. Out at 12:00 am India time on 1 January 2027.',
};

export default function Home() {
  return (
    <div className="bg-[#09090b] text-white">
      <LaunchCountdown />
    </div>
  );
}
