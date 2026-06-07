// app/page.tsx

import React from 'react';
import Component from '@/components/landing';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* You can include any global elements here, like a header or image */}
      
      
      {/* Main content */}
      <main className="flex-1">
        <Component />
      </main>
      
      {/* Footer or other global elements */}
      <footer className="py-6 text-center text-sm text-muted-foreground">
        © 2023 EcoTrail. All rights reserved.
      </footer>
    </div>
  );
}
