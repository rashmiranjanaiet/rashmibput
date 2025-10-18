import type { ComponentType } from 'react';

export interface InputField {
  name: string;
  placeholder: string;
  type: 'textarea' | 'text';
  rows?: number;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  promptTemplate: string;
  inputFields: InputField[];
  // Fix: Use ComponentType from react to resolve namespace error.
  icon: ComponentType<{ className?: string }>;
}

export type Inputs = {
  [key: string]: string;
};
