"use client";

import TeamSection from "@/components/ui/TeamSection";
import { useTeamMembers } from "@/lib/teamClient";

export default function ManagedTeamSection({ showAll = false, limit = 4 }: { showAll?: boolean; limit?: number }) {
  const { members, loading, error, reload } = useTeamMembers();
  return (
    <TeamSection
      members={members}
      showAll={showAll}
      limit={limit}
      loading={loading}
      error={error}
      onRetry={() => void reload()}
    />
  );
}
