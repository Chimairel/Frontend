// src/app/page.tsx

import { redirect } from 'next/navigation';

// The default component for the root route ( / )
export default function HomePage() {
  // Use the redirect function to immediately send the user to the /register route
  redirect('/register');
  
  // Note: This component code below will technically never execute, 
  // but a component function must return something, even if unreachable.
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <p>Redirecting to Registration Page...</p>
    </div>
  );
}