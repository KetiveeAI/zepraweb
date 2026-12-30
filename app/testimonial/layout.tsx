import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Zepra Browser and its testers',
  description: 'What Zepra Browser is, what works in the first beta, and what the people testing it say.',
};

export default function TestimonialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
