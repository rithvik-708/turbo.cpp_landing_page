'use client';

import { useEffect } from 'react';
import { initTurbo } from '@/lib/runtime';

/**
 * Attaches the page's interactive behavior (pipeline canvas, architecture explorer,
 * inference simulation, performance demos, terminal, …) once the static markup is mounted.
 * initTurbo() is idempotent, so React Strict Mode's double effect run is harmless.
 */
export default function TurboRuntime() {
  useEffect(() => {
    // An error in the vanilla runtime (e.g. a section's markup was removed) must never
    // reach React's error boundary, which would replace the whole page with an error screen.
    try {
      initTurbo();
    } catch (err) {
      console.error('[turbo] runtime init failed:', err);
    }
  }, []);
  return null;
}
