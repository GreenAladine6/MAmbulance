// Client contact details from the supplied Meher Ambulance website project.
const DEFAULT_PHONE_NUMBERS = ["+21694000009", "+21650820829"] as const;

export const business = {
  name: "Meher Ambulance",
  // Leave empty until a mailbox works. An empty value hides the email everywhere.
  email: "" as string,
  logo: "/meher/logo.png",
};

export function businessPhoneNumbers(primary?: string) {
  return [primary?.trim() || DEFAULT_PHONE_NUMBERS[0], DEFAULT_PHONE_NUMBERS[1]] as const;
}
