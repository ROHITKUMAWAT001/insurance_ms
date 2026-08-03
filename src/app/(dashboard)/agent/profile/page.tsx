import { getCurrentUser } from "@/lib/auth";
import { ProfileForm } from "@/components/dashboard/ProfileForm";

export default async function AgentProfilePage() {
  const user = await getCurrentUser();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Profile</h1>
        <p className="text-stone-600 mt-1">Manage your personal information.</p>
      </div>
      <ProfileForm
        profile={{
          name: user!.name,
          email: user!.email,
          role: user!.role,
          phone: user!.phone,
          address: user!.address,
          dob: user!.dob?.toISOString() || null,
        }}
      />
    </div>
  );
}
