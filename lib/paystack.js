import crypto from 'crypto';

// Paystack helpers shared by the checkout, cancel and webhook routes.
//
// ChurchCompass moved from the old Paystack account to ELMORIL LIMITED. Existing subscribers
// still live on the OLD account until they cancel or lapse, so for now we accept both:
//   PAYSTACK_SECRET_KEY          current (ELMORIL LIMITED) key
//   PAYSTACK_SECRET_KEY_LEGACY   old account key (remove once old subscribers are gone)
//   PAYSTACK_WEBHOOK_SECRET      the account's webhook signing secret (whsec_...), if Paystack signs with it

export function paystackSecrets() {
  return [
    process.env.PAYSTACK_SECRET_KEY,
    process.env.PAYSTACK_SECRET_KEY_LEGACY,
    process.env.PAYSTACK_WEBHOOK_SECRET,
  ].filter(Boolean);
}

// True if `signature` is a valid HMAC-SHA512 of the raw body under any known secret.
export function verifyPaystackSignature(rawBody, signature) {
  if (!signature) return false;
  const given = Buffer.from(signature);
  return paystackSecrets().some((secret) => {
    const expected = Buffer.from(crypto.createHmac('sha512', secret).update(rawBody).digest('hex'));
    return expected.length === given.length && crypto.timingSafeEqual(expected, given);
  });
}

// API keys to try, in order, when calling Paystack about an existing subscription.
export function paystackApiKeys() {
  return [process.env.PAYSTACK_SECRET_KEY, process.env.PAYSTACK_SECRET_KEY_LEGACY].filter(Boolean);
}
