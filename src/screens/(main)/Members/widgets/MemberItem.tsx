import { colors } from "@/src/constants/colors";
import { MemberItem as SharedMemberItem } from "@/src/components/items";
import { OrgMember } from "@/src/services/api/organizations/types";

const ROLE_CONFIG = {
  org_admin: { label: "Admin", bg: "rgba(0, 122, 255, 0.1)", color: colors.tint },
  worker: { label: "Worker", bg: colors.tertiarySystemBackground, color: colors.secondaryLabel },
} as const;

export const MemberItem = ({ user, role, joined_at }: OrgMember) => (
  <SharedMemberItem
    user={user}
    joined_at={joined_at}
    roleBadge={role ? ROLE_CONFIG[role] : ROLE_CONFIG.worker}
  />
);
