/**
 * Private review records. Keep instances in an owner-approved private store
 * outside the frontend import graph. Use the public entry's ID after approval.
 */
export type PrivatePortfolioEvidence = {
  id: string;
  portfolio: "creative" | "qa";
  candidateTitle: string;
  privateReferences?: readonly string[];
  contribution?: string;
  permission: "pending" | "granted" | "denied";
  authorizationRecord?: string;
  confidentialityRestrictions: readonly string[];
  requiredAssets: readonly string[];
  missingInformation: readonly string[];
  publicationReadiness: "blocked" | "in review" | "ready";
};
