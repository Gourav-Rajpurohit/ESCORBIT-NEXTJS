import React from 'react';
import { ContactSplit } from '@/components/sections/ContactPage/ContactSplit';

export default function ContactPage() {
  return (
    <div className="pt-16 lg:pt-20 min-h-screen flex flex-col bg-brand-black">
      <ContactSplit />
    </div>
  );
}
