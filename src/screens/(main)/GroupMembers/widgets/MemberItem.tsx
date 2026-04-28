import { colors } from "@/src/constants/colors";
import { MemberItem as SharedMemberItem } from "@/src/components/items";
import { GroupMember } from "@/src/services/api/groups/types";

const ROLE_CONFIG = {
  manager: { label: "Manager", bg: "rgba(0, 122, 255, 0.1)", color: colors.tint },
  worker: { label: "Worker", bg: colors.tertiarySystemBackground, color: colors.secondaryLabel },
} as const;

export const MemberItem = ({ user, role, joined_at }: GroupMember) => (
  <SharedMemberItem
    user={user}
    joined_at={joined_at}
    roleBadge={role ? ROLE_CONFIG[role] : ROLE_CONFIG.worker}
  />
);
