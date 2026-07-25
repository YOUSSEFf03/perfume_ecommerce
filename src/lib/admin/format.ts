import { formatDistanceToNowStrict } from "date-fns";

export function relativeTime(iso: string): string {
  return formatDistanceToNowStrict(new Date(iso), { addSuffix: true });
}
