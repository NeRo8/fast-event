export type MemberUser = {
  first_name?: string | null;
  last_name?: string | null;
  username: string;
};

export type MemberRole = "manager" | "worker" | "org_admin" | undefined;

export const getMemberDisplayData = (user: MemberUser, joined_at: string) => {
  const fullName =
    user.first_name && user.last_name
      ? `${user.first_name} ${user.last_name}`
      : null;

  const initials = fullName
    ? `${user.first_name![0]}${user.last_name![0]}`.toUpperCase()
    : user.username[0].toUpperCase();

  const joinedDate = new Date(joined_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return { fullName, initials, joinedDate };
};
