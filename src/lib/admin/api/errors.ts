export class AdminApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "AdminApiError";
  }
}

/** Maps a caught error to copy safe to show directly in the UI. */
export function getFriendlyErrorMessage(error: unknown): string {
  if (error instanceof AdminApiError) {
    switch (error.status) {
      case 401:
        return "Your session has expired. Please log in again.";
      case 403:
        return "You don't have permission to do that.";
      case 404:
        return "That item couldn't be found — it may have already been removed.";
      case 409:
        return error.message;
      case 0:
      case 502:
        return "Could not reach the Quick Chic API. Is the backend running?";
      default:
        return error.message || "Something went wrong. Please try again.";
    }
  }
  return "Something went wrong. Please try again.";
}

/**
 * Login is the one place a 401 doesn't mean "your session expired" — it means the
 * credentials were wrong. The backend already returns a clear message for that case.
 */
export function getLoginErrorMessage(error: unknown): string {
  if (error instanceof AdminApiError) {
    if (error.status === 0 || error.status === 502) {
      return "Could not reach the Quick Chic API. Is the backend running?";
    }
    return error.message || "Invalid email or password.";
  }
  return "Something went wrong. Please try again.";
}
