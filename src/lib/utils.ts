import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Removes server-managed fields before sending a payload to the API.
 * The backend rejects unknown properties (forbidNonWhitelisted), and edit
 * forms are seeded with full entities that include these fields.
 */
export function stripMeta<T extends object>(data: T) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { id, createdAt, updatedAt, ...rest } = data as T & { id?: unknown; createdAt?: unknown; updatedAt?: unknown }
  return rest
}
