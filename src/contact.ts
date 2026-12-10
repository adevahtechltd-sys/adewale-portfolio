import { findService } from "./services";

export type ContactSettings = { email?: string; whatsapp?: string };
export const publicContact: ContactSettings = {
  email: "hardymie4luv98@gmail.com",
  whatsapp: "+2349167327514",
};

export const enquiryTypes = [
  { id: "employment", label: "Employment opportunity" },
  { id: "freelance", label: "Freelance project" },
  { id: "collaboration", label: "Business collaboration" },
  { id: "training", label: "Training or consultation" },
  { id: "general", label: "General enquiry" },
] as const;
export type EnquiryType = (typeof enquiryTypes)[number]["id"];

export function contactPath(
  options: { service?: string; type?: EnquiryType } = {},
) {
  const search = new URLSearchParams();
  const service = findService(options.service);
  if (service) search.set("service", service.id);
  if (options.type) search.set("type", options.type);
  return search.size ? `/contact?${search.toString()}` : "/contact";
}

export type Enquiry = {
  name: string;
  company: string;
  type: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
};
export type EnquiryErrors = Partial<
  Record<"name" | "type" | "message", string>
>;

export function validateEnquiry(enquiry: Enquiry): EnquiryErrors {
  return {
    ...(!enquiry.name.trim() && { name: "Enter your name." }),
    ...(!enquiryTypes.some(({ id }) => id === enquiry.type) && {
      type: "Choose an enquiry type.",
    }),
    ...(!enquiry.message.trim() && {
      message: "Enter a message describing your enquiry.",
    }),
  };
}

export function composeEnquiry(enquiry: Enquiry) {
  const type =
    enquiryTypes.find(({ id }) => id === enquiry.type)?.label ??
    "General enquiry";
  const service = findService(enquiry.service)?.title;
  const subject = service ? `${type} · ${service}` : type;
  const details = [
    `Enquiry type: ${type}`,
    enquiry.company.trim() && `Company: ${enquiry.company.trim()}`,
    service && `Service required: ${service}`,
    enquiry.budget.trim() && `Project budget: ${enquiry.budget.trim()}`,
    enquiry.timeline.trim() && `Project timeline: ${enquiry.timeline.trim()}`,
  ].filter(Boolean);
  return {
    subject,
    body: [
      "Hello Adewale,",
      `My name is ${enquiry.name.trim()}.`,
      details.join("\n"),
      `Project details:\n${enquiry.message.trim()}`,
      "I look forward to hearing from you.",
    ].join("\n\n"),
  };
}

export function emailEnquiry(
  email: string | undefined,
  message?: ReturnType<typeof composeEnquiry>,
) {
  if (!email || !/^[A-Za-z0-9_.+%-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email))
    return undefined;
  const recipient = email.split("@").map(encodeURIComponent).join("@");
  if (!message) return `mailto:${recipient}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.body.replace(/\r?\n/g, "\r\n"))}`;
}

export function whatsappEnquiry(
  phone: string | undefined,
  message?: ReturnType<typeof composeEnquiry>,
) {
  if (!phone || !/^\+[1-9]\d{7,14}$/.test(phone)) return undefined;
  if (!message) return `https://wa.me/${phone.slice(1)}`;
  return `https://wa.me/${phone.slice(1)}?text=${encodeURIComponent(message.body)}`;
}
