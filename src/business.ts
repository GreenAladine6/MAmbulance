// Client contact details from the supplied Meher Ambulance website project.
const DEFAULT_PHONE_NUMBERS = ["+21694000009", "+21650820829"] as const;

export const business = {
  name: "Meher Ambulance",
  email: "contact@meherambulance.tn",
  logo: "/meher/logo.png",
};

export function businessPhoneNumbers(primary?: string) {
  return [primary?.trim() || DEFAULT_PHONE_NUMBERS[0], DEFAULT_PHONE_NUMBERS[1]] as const;
}
