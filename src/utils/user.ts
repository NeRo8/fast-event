export const getUserFullname = (
  firstName: string | null | undefined,
  lastName: string | null | undefined,
) => {
  if (!firstName && !lastName) return null;
  if (!firstName) return lastName;
  if (!lastName) return firstName;
  return `${firstName} ${lastName}`;
};

export const getUserInitials = (
  firstName: string | null | undefined,
  lastName: string | null | undefined,
) => {
  if (!firstName && !lastName) return null;
  if (!firstName) return lastName?.[0]?.toUpperCase() ?? null;
  if (!lastName) return firstName?.[0]?.toUpperCase() ?? null;
  return `${firstName[0]}${lastName[0]}`.toUpperCase();
};
