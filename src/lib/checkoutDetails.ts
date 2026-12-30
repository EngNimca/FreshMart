import type { DeliveryMethod } from "@/types/shop";

export interface CheckoutDetails {
  orderId: string;

  customer: {
    fullName: string;
    email: string;
    phone: string;
  };

  delivery?: {
    city: string;
    district: string;
    street: string;
    notes: string;
  };
}

// Temporary in-memory information.
// Nothing in this module is saved to LocalStorage.

let currentDetails: CheckoutDetails | null = null;

const listeners = new Set<() => void>();

function readField(
  form: HTMLFormElement,
  id: string,
  maxLength: number
): string {
  const field = form.elements.namedItem(id);

  if (
    field instanceof HTMLInputElement ||
    field instanceof HTMLTextAreaElement
  ) {
    return field.value.trim().slice(0, maxLength);
  }

  return "";
}

function maskEmail(email: string): string {
  const separator = email.lastIndexOf("@");

  if (separator <= 0) {
    return "***";
  }

  const name = email.slice(0, separator);
  const domain = email.slice(separator + 1);

  return `${name.slice(0, Math.min(3, name.length))}***@${domain}`;
}

function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  if (digits.length < 7) {
    return "***";
  }

  return `${digits.slice(0, 2)}****${digits.slice(-3)}`;
}

export function captureCheckoutDetails(
  form: HTMLFormElement,
  orderId: string,
  deliveryMethod: DeliveryMethod
): CheckoutDetails {
  const firstName = readField(form, "firstName", 50);
  const lastName = readField(form, "lastName", 50);
  const email = readField(form, "email", 100);
  const phone = readField(form, "phone", 16);

  if (!firstName || !lastName || !email || !phone) {
    throw new Error("Incomplete customer details.");
  }

  const details: CheckoutDetails = {
    orderId,

    customer: {
      fullName: `${firstName} ${lastName}`,
      email: maskEmail(email),
      phone: maskPhone(phone),
    },
  };

  if (deliveryMethod === "delivery") {
    const city = readField(form, "city", 80);
    const district = readField(form, "district", 80);
    const street = readField(form, "address", 150);

    if (!district || !street) {
      throw new Error("Incomplete delivery details.");
    }

    details.delivery = {
      city: city || "Mogadishu",
      district,
      street,
      notes: readField(form, "notes", 300),
    };
  }

  return details;
}

export function saveCheckoutDetails(
  details: CheckoutDetails
): void {
  currentDetails = details;

  listeners.forEach((listener) => listener());
}

export function getCheckoutDetails():
  | CheckoutDetails
  | null {
  return currentDetails;
}

export function getServerCheckoutDetails(): null {
  return null;
}

export function subscribeCheckoutDetails(
  listener: () => void
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function clearCheckoutDetails(): void {
  currentDetails = null;

  listeners.forEach((listener) => listener());
}