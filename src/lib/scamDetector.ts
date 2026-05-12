export interface ClientInput {
  name: string;
  email: string;
  company: string;
  website: string;
  country: string;
  budget: string;
  message: string;
  paymentMethod: string;
  timeline: string;
}

export interface Flag {
  level: "high" | "medium" | "low" | "good";
  title: string;
  detail: string;
}

export interface DetectionResult {
  score: number; // 0 = safe, 100 = scam
  verdict: "Likely Legit" | "Proceed with Caution" | "High Risk" | "Almost Certainly a Scam";
  flags: Flag[];
}

const FREE_EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com",
  "aol.com", "proton.me", "protonmail.com", "icloud.com", "mail.com",
];

const URGENCY_WORDS = ["urgent", "asap", "immediately", "right away", "today only", "deadline tomorrow"];
const SCAM_PHRASES = [
  "western union", "money order", "cashier check", "cashier's check",
  "overpay", "send the difference", "shipping agent", "my agent will",
  "deaf", "hearing impaired", "god bless", "praise god",
  "bitcoin only", "crypto only", "gift card",
];
const VAGUE_PHRASES = ["various items", "different products", "the project", "the items", "as discussed"];

export function detectScam(input: ClientInput): DetectionResult {
  const flags: Flag[] = [];
  let score = 0;

  const emailLower = input.email.toLowerCase().trim();
  const messageLower = input.message.toLowerCase();
  const domain = emailLower.split("@")[1] ?? "";

  // Email checks
  if (!emailLower) {
    flags.push({ level: "medium", title: "No email provided", detail: "Always require contact info." });
    score += 15;
  } else if (FREE_EMAIL_DOMAINS.includes(domain)) {
    flags.push({
      level: "medium",
      title: "Free email domain",
      detail: `Uses ${domain}. Real businesses usually have a custom domain.`,
    });
    score += 15;
  } else if (domain) {
    flags.push({ level: "good", title: "Custom email domain", detail: `Uses ${domain}.` });
    score -= 5;
  }

  // Domain mismatch
  if (input.website && domain) {
    const siteHost = input.website.replace(/https?:\/\//, "").replace(/^www\./, "").split("/")[0];
    if (siteHost && !domain.includes(siteHost) && !FREE_EMAIL_DOMAINS.includes(domain)) {
      flags.push({
        level: "medium",
        title: "Email doesn't match website",
        detail: `Website ${siteHost} but email on ${domain}.`,
      });
      score += 10;
    }
  }

  // Website
  if (!input.website) {
    flags.push({ level: "low", title: "No website listed", detail: "Hard to verify the business." });
    score += 8;
  }

  // Company
  if (!input.company) {
    flags.push({ level: "low", title: "No company name", detail: "Individual clients are fine, but verify identity." });
    score += 5;
  }

  // Message checks
  if (!messageLower.trim()) {
    flags.push({ level: "medium", title: "Empty brief", detail: "No project details provided." });
    score += 15;
  } else {
    if (messageLower.length < 80) {
      flags.push({ level: "low", title: "Very short message", detail: "Real clients usually share context." });
      score += 8;
    }
    URGENCY_WORDS.forEach((w) => {
      if (messageLower.includes(w)) {
        flags.push({ level: "medium", title: `Urgency pressure: "${w}"`, detail: "Scammers rush you past due diligence." });
        score += 10;
      }
    });
    SCAM_PHRASES.forEach((w) => {
      if (messageLower.includes(w)) {
        flags.push({ level: "high", title: `Classic scam phrase: "${w}"`, detail: "This phrase appears in known scam templates." });
        score += 25;
      }
    });
    VAGUE_PHRASES.forEach((w) => {
      if (messageLower.includes(w)) {
        flags.push({ level: "low", title: `Vague reference: "${w}"`, detail: "Lacks specifics — could be a copy-paste." });
        score += 6;
      }
    });
    // Grammar heuristic: lots of capitalisation issues
    const capRatio = (messageLower.match(/[a-z]/g)?.length ?? 1) / Math.max(input.message.length, 1);
    if (capRatio > 0.95) {
      flags.push({ level: "low", title: "Unusual writing style", detail: "Almost no capital letters — typical of bulk scam emails." });
      score += 6;
    }
  }

  // Payment method
  const pay = input.paymentMethod.toLowerCase();
  if (pay) {
    if (pay.includes("western union") || pay.includes("money order") || pay.includes("gift")) {
      flags.push({ level: "high", title: "Untraceable payment method", detail: input.paymentMethod });
      score += 30;
    } else if (pay.includes("crypto") || pay.includes("bitcoin")) {
      flags.push({ level: "medium", title: "Crypto-only payment", detail: "Irreversible — common in scams." });
      score += 15;
    } else if (pay.includes("escrow") || pay.includes("stripe") || pay.includes("wire") || pay.includes("bank")) {
      flags.push({ level: "good", title: "Standard payment method", detail: input.paymentMethod });
      score -= 5;
    }
  }

  // Budget vs timeline mismatch
  const budgetNum = parseInt(input.budget.replace(/[^\d]/g, ""), 10);
  if (!Number.isNaN(budgetNum)) {
    if (budgetNum > 50000 && messageLower.length < 200) {
      flags.push({ level: "high", title: "Huge budget, vague brief", detail: "Big numbers used as bait." });
      score += 20;
    }
    if (budgetNum > 0 && budgetNum < 50) {
      flags.push({ level: "low", title: "Unrealistically low budget", detail: "May be undervaluing your work." });
      score += 5;
    }
  }

  if (input.timeline.toLowerCase().includes("24 hour") || input.timeline.toLowerCase().includes("today")) {
    flags.push({ level: "medium", title: "Impossibly tight timeline", detail: input.timeline });
    score += 10;
  }

  score = Math.max(0, Math.min(100, score));

  let verdict: DetectionResult["verdict"];
  if (score >= 70) verdict = "Almost Certainly a Scam";
  else if (score >= 45) verdict = "High Risk";
  else if (score >= 20) verdict = "Proceed with Caution";
  else verdict = "Likely Legit";

  return { score, verdict, flags };
}
