import { useMemo } from "react";

import { DropdownPicker } from "@components/pickers/DropdownPicker";

import { useGroups } from "@services/api/groups/queries";

interface GroupPickerFieldProps {
  value?: number;
  onChange: (value: number) => void;
  error?: string;
}

export const GroupPickerField = ({
  value,
  onChange,
  error,
}: GroupPickerFieldProps) => {
  const { data: groups = [] } = useGroups();

  const groupOptions = useMemo(
    () =>
      groups.map((group) => ({
        label: group.name,
        value: group.id,
      })),
    [groups],
  );

  return (
    <DropdownPicker
      label="Group"
      placeholder="Choose a group"
      data={groupOptions}
      value={value ?? null}
      onChange={onChange}
      error={error}
    />
  );
};
