import { Avatar } from "./Avatar";

export function ProfileHeader({ user, profile }) {
  const { fullName, role, avatar } = user?.user_metadata || {};
  const isNewUser = profile?.is_new_user;

  return (
    <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-3">
      <div className="flex items-center gap-3">
        <Avatar avatar={avatar} />
        <div className="flex flex-col">
          <h3 className="text-sm font-semibold text-gray-900">{fullName}</h3>
          <p className="items-start text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <div>
        <h2>
          {isNewUser ? (
            <>
              Welcome, {fullName}! <br />
              <span className="text-sm font-semibold">
                Update your profile to get started
              </span>
            </>
          ) : (
            "Update your profile"
          )}
        </h2>
      </div>
    </div>
  );
}
