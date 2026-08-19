'use client';

import { useState } from 'react';
import { createGuest } from '../lib/api';

export default function Home() {
  const [loading, setLoading] = useState(false);

  async function handleGuestLogin() {
    try {
      setLoading(true);

      const user = await createGuest();

      localStorage.setItem('userId', user.id);
      localStorage.setItem('userName', user.name);

      window.location.href = '/dashboard';
    } catch (error) {
      console.error(error);
      alert('Unable to continue as guest');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Task Management
        </h1>

        <p className="mt-4 text-gray-600">
          Manage your tasks easily.
        </p>

        <button
          onClick={handleGuestLogin}
          disabled={loading}
          className="mt-6 rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Continue as Guest'}
        </button>
      </div>
    </main>
  );
}