export const MAX_RESUME_BYTES = 3 * 1024 * 1024;
export const RESUME_ACCEPT = ".pdf,.doc,.docx";

export function resumeExtension(filename: string) {
  return /\.(pdf|doc|docx)$/i.exec(filename)?.[1].toLowerCase() ?? null;
}
