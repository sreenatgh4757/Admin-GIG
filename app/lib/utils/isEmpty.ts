/* eslint-disable @typescript-eslint/no-explicit-any */
export const isEmpty = (obj: any): boolean => {
  if (obj == null) return true; // Handles null and undefined

  // Check if the object has any own properties
  for (const prop in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, prop)) {
      return false;
    }
  }

  return true;
};

export const isEmptyString = (value: string | null | undefined): boolean => {
  return (
    value == null || (typeof value === 'string' && value.trim().length === 0)
  );
};
