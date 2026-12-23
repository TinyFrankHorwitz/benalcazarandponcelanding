
export function formatPhoneHref(phoneNumber: string): string {
  // Keeps only digits and a leading '+' sign
  return phoneNumber.replace(/[^\d+]/g, '');
}
