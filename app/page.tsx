import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to dashboard immediately
  redirect('/dashboard');
  
  return (
    <main>
      <h1 className="text-2xl font-bold">The Gig App</h1>
    </main>
  );
}
