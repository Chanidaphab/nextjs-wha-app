import CommandCenterShell from "@/components/command-center-shell";
import CommandCenterDashboard from "@/components/command-center-dashboard";

export default function Page() {
  return (
    <CommandCenterShell>
      <CommandCenterDashboard />
    </CommandCenterShell>
  );
}
