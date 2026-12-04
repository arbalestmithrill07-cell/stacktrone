const messages: Record<string, string> = {
  email: "Please enter a valid email address.",
  code: "That access code isn't right. Check the code you were given.",
  rate: "Too many attempts. Please wait a minute and try again.",
};
export function AuthError({ code }: { code?: string }) {
  if (!code || !messages[code]) return null;
  return <p role="alert" className="mb-4 rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger-text">{messages[code]}</p>;
}
