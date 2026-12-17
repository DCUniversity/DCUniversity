// An error in the index files or in the folders. It says which file or folder (file) and why (reason).
export class ContentError extends Error {
  readonly file: string;
  readonly reason: string;

  constructor(file: string, reason: string) {
    super(`${file}: ${reason}`);
    this.name = 'ContentError';
    this.file = file;
    this.reason = reason;
  }
}
