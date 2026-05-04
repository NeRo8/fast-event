import { formatDateShort } from "@utils/format";

export type MemberRole = "manager" | "worker" | "org_admin" | undefined;

export const getMemberDisplayData = (
  firstName: string | null | undefined,
  lastName: string | null | undefined,
  username: string,
  joinedAt: string,
) => {
  const fullName =
    firstName && lastName ? `${firstName} ${lastName}` : null;

  const initials = fullName
    ? `${firstName![0]}${lastName![0]}`.toUpperCase()
    : username[0].toUpperCase();

  const joinedDate = formatDateShort(joinedAt);

  return { fullName, initials, joinedDate };
};
