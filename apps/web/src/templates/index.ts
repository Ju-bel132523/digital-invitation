import type { ComponentType } from 'react';
import type { TemplateProps } from './blocks';
import { Sah } from './Sah';

// Tambah template baru: import file-nya, lalu daftarkan di sini.
export const TEMPLATES: Record<string, ComponentType<TemplateProps>> = {
  sah: Sah,
};
