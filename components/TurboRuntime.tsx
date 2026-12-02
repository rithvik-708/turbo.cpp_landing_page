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
    initTurbo();
  }, []);
  return null;
}
