import { createHash } from "node:crypto";

const fileTypes = {
  "Adewale_Alonge_Sunday_CV_Reviewed.pdf": {
    format: "PDF",
    mime: "application/pdf",
  },
  "Adewale_Alonge_Sunday_CV_Reviewed.docx": {
    format: "Word",
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  },
} as const;

type Filename = keyof typeof fileTypes;
export type ResumeApproval = {
  filename: string;
  approved: boolean;
  sha256: string;
};
export type ResumeDownload = {
  filename: string;
  format: "PDF" | "Word";
  href: string;
  bytes: number;
};

export function approvedResumeAssets(
  approvals: readonly ResumeApproval[],
  readFile: (filename: string) => Buffer | undefined,
) {
  const seen = new Set<string>();
  return approvals.flatMap(({ filename, approved, sha256 }) => {
    if (!approved || !Object.hasOwn(fileTypes, filename) || seen.has(filename))
      return [];
    const value = readFile(filename);
    if (
      !value?.length ||
      !/^[a-f0-9]{64}$/i.test(sha256) ||
      createHash("sha256").update(value).digest("hex") !== sha256.toLowerCase()
    )
      return [];
    const info = fileTypes[filename as Filename];
    const recognized =
      info.format === "PDF"
        ? value.subarray(0, 5).toString() === "%PDF-"
        : value.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])) &&
          value.includes("[Content_Types].xml") &&
          value.includes("word/document.xml");
    if (!recognized) return [];
    seen.add(filename);
    const download: ResumeDownload = {
      filename,
      format: info.format,
      href: `documents/adewale-sunday-cv.${info.format === "PDF" ? "pdf" : "docx"}`,
      bytes: value.length,
    };
    return [{ download, source: value, mime: info.mime }];
  });
}
