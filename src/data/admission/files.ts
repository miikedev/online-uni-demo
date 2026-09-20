import type { FileDef, FileKey, QrPaymentMethod } from "./types";

export const fileDefs: Record<FileKey, FileDef> = {
  academic: {
    key: "academic",
    label: "Academic Records",
    exts: ["pdf"],
    accept: ".pdf,application/pdf",
    maxMb: 10,
    help: "PDF only, up to 10MB",
  },
  disability: {
    key: "disability",
    label: "Disability Support Letter",
    exts: ["pdf"],
    accept: ".pdf,application/pdf",
    maxMb: 10,
    help: "PDF only, up to 10MB",
  },
  cdm: {
    key: "cdm",
    label: "CDM Recognition Letter / Self-Declaration",
    exts: ["pdf"],
    accept: ".pdf,application/pdf",
    maxMb: 10,
    help: "PDF only, up to 10MB",
  },
  payment: {
    key: "payment",
    label: "Payment Slip",
    exts: ["pdf", "jpg", "jpeg", "png"],
    accept: ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png",
    maxMb: 4,
    help: "PDF, JPG or PNG — up to 4MB",
  },
};

export const qrPaymentMethods: Record<string, QrPaymentMethod> = {
  nugpay: {
    id: "nugpay",
    title: "Scan to Pay — NUG Pay",
    description: "Scan this QR code with the NUG Pay app to transfer the application fee to MNOU Admission Office.",
  },
  sdb: {
    id: "sdb",
    title: "Scan to Pay — SDB",
    description:
      "Scan this QR code with your SDB mobile banking app to transfer the application fee to MNOU Admission Office (Acc No. 0123-4567-8901).",
  },
};

export const rejectRemark =
  "Your uploaded academic transcript is not clearly readable and the CDM recognition letter is missing a valid issuing signature. Please re-apply with corrected documents before the admission deadline.";
