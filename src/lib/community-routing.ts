export const COMMUNITY_PATH = "/community";

export function communityRedirect(search: string) {
  return `${COMMUNITY_PATH}${search}`;
}

export function communitySignInReturn(origin: string) {
  return `${origin}${COMMUNITY_PATH}`;
}