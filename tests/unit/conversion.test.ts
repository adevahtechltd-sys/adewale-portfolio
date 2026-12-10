import { createHash } from "node:crypto";
import { expect, it } from "vitest";
import { approvedResumeAssets } from "../../build/resume-assets";
import {
  composeEnquiry,
  contactPath,
  emailEnquiry,
  publicContact,
  validateEnquiry,
  whatsappEnquiry,
} from "../../src/contact";
import { findService, services, workflow } from "../../src/services";

const enquiry = {
  name: " Example Visitor ",
  company: "A & B",
  type: "freelance",
  service: "software-qa",
  budget: "",
  timeline: "Next month",
  message: "Can we test the sign-in flow?\nThanks!",
};

it("keeps nine service IDs unique and makes service enquiry URLs predictable", () => {
  expect(services).toHaveLength(9);
  expect(new Set(services.map(({ id }) => id)).size).toBe(9);
  expect(services.every(({ deliverables }) => deliverables.length > 0)).toBe(
    true,
  );
  expect(workflow).toHaveLength(6);
  expect(findService("software-qa")?.title).toBe(
    "Software Testing and Quality Assurance",
  );
  expect(contactPath({ service: "software-qa", type: "freelance" })).toBe(
    "/contact?service=software-qa&type=freelance",
  );
  expect(contactPath({ service: "unrecognized" })).toBe("/contact");
});

it("validates required inputs and composes a message without empty optional fields", () => {
  expect(validateEnquiry(enquiry)).toEqual({});
  expect(
    validateEnquiry({ ...enquiry, name: " ", type: "unknown", message: "" }),
  ).toEqual({
    name: "Enter your name.",
    type: "Choose an enquiry type.",
    message: "Enter a message describing your enquiry.",
  });
  const draft = composeEnquiry(enquiry);
  expect(draft.subject).toBe(
    "Freelance project · Software Testing and Quality Assurance",
  );
  expect(draft.body).toContain(
    "My name is Example Visitor.\n\nEnquiry type: Freelance project\nCompany: A & B",
  );
  expect(draft.body).not.toContain("Project budget:");
  expect(draft.body).toContain("Project timeline: Next month");
  expect(
    composeEnquiry({ ...enquiry, service: "unrecognized" }).body,
  ).not.toContain("Service required:");
});

it("encodes mailto and WhatsApp drafts against explicitly supplied destinations", () => {
  const message = composeEnquiry(enquiry);
  const mail = emailEnquiry("demo+portfolio@example.invalid", message);
  expect(mail).toMatch(/^mailto:demo%2Bportfolio@example\.invalid\?/);
  expect(new URL(mail ?? "").searchParams.get("subject")).toBe(message.subject);
  expect(new URL(mail ?? "").searchParams.get("body")).toBe(
    message.body.replace(/\n/g, "\r\n"),
  );
  const chat = new URL(whatsappEnquiry("+12025550100", message) ?? "");
  expect(chat.pathname).toBe("/12025550100");
  expect(chat.searchParams.get("text")).toBe(message.body);
  expect(
    emailEnquiry("demo@example.invalid?bcc=test", message),
  ).toBeUndefined();
  expect(whatsappEnquiry("02012345678", message)).toBeUndefined();
  expect(emailEnquiry(publicContact.email)).toBe(
    "mailto:hardymie4luv98@gmail.com",
  );
  expect(whatsappEnquiry(publicContact.whatsapp)).toBe(
    "https://wa.me/2349167327514",
  );
});

it("includes only approved CV bytes with the expected filename, format and SHA-256", () => {
  const pdfBytes = Buffer.from("%PDF-1.7\n%%EOF\n");
  const wordBytes = Buffer.concat([
    Buffer.from([0x50, 0x4b, 0x03, 0x04]),
    Buffer.from("[Content_Types].xml word/document.xml"),
  ]);
  const pdf = {
    filename: "Adewale_Alonge_Sunday_CV_Reviewed.pdf",
    approved: true,
    sha256: createHash("sha256").update(pdfBytes).digest("hex"),
  };
  const word = {
    filename: "Adewale_Alonge_Sunday_CV_Reviewed.docx",
    approved: true,
    sha256: createHash("sha256").update(wordBytes).digest("hex"),
  };
  expect(
    approvedResumeAssets([pdf, word], (filename) =>
      filename === pdf.filename ? pdfBytes : wordBytes,
    ).map(({ download }) => download),
  ).toEqual([
    {
      filename: pdf.filename,
      format: "PDF",
      href: "documents/adewale-sunday-cv.pdf",
      bytes: pdfBytes.length,
    },
    {
      filename: word.filename,
      format: "Word",
      href: "documents/adewale-sunday-cv.docx",
      bytes: wordBytes.length,
    },
  ]);
  expect(approvedResumeAssets([pdf], () => undefined)).toEqual([]);
  expect(approvedResumeAssets([pdf], () => Buffer.alloc(0))).toEqual([]);
  expect(approvedResumeAssets([pdf], () => wordBytes)).toEqual([]);
  expect(
    approvedResumeAssets([{ ...pdf, sha256: word.sha256 }], () => wordBytes),
  ).toEqual([]);
  let reads = 0;
  expect(
    approvedResumeAssets(
      [
        { ...pdf, approved: false },
        { ...pdf, filename: "../secret.pdf" },
      ],
      () => {
        reads++;
        return pdfBytes;
      },
    ),
  ).toEqual([]);
  expect(reads).toBe(0);
});
