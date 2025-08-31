import crypto from "crypto";

export const generateResetToken = () => {
  const raw = crypto.randomBytes(32).toString("hex");
  const hash = crypto.createHash("sha256").update(raw).digest("hex"); // store this
  return { raw, hash };
};
