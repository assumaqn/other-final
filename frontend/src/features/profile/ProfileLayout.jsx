import { useUser } from "../authentication/useUser";
import { useCurrentUser } from "../User/useCurrentUser";
import ProfileForm from "./ProfileForm";
import { ProfileHeader } from "./ProfileHeader";
function ProfileLayout() {
  const { user } = useUser();
  const { profile } = useCurrentUser();

  return (
    <div className="mx-auto w-[600px] space-y-6 overflow-hidden rounded-md bg-white p-4 shadow-sm">
      <ProfileHeader user={user} profile={profile} />
      <ProfileForm user={user} profile={profile} />
    </div>
  );
}

export default ProfileLayout;
