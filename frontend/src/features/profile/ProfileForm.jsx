import { useForm } from "react-hook-form";
import { useUpdateProfile } from "./useUpdateProfile";
import toast from "react-hot-toast";
import { inputFields } from "./inputFields";
import { useNavigate } from "react-router-dom";
function ProfileForm({ user, profile }) {
  const { fullName, role } = user?.user_metadata || {};
  const { email, id } = user;
  const { update, isPending } = useUpdateProfile();
  const isNewUser = profile?.is_new_user;
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    getValues,
    reset,

    formState: { errors },
  } = useForm({
    defaultValues: {
      Name: fullName,
      Email: email,
      Role: role,
    },
  });

  function onSubmit(data) {
    const imageFile = data?.image?.[0];
    const password = data?.newPassword;

    if (!imageFile && !password) {
      toast("Nothing to update");
      return;
    }

    update(
      {
        password: password || undefined,
        id,
        ...(imageFile ? { avatar: imageFile } : {}),
      },
      { onSettled: () => reset() },
    );
  }

  function handleSkip() {
    update({ id }, { onSuccess: () => navigate(`/${role}/dashboard`) });
  }

  return (
    <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit(onSubmit)}>
      {inputFields.map((input) => (
        <div key={input.label} className="flex flex-col gap-2">
          <div className="flex items-center gap-7">
            <label className="text-sm font-medium">{input.label}</label>

            {input.name === "confirmPassword" && (
              <p className="text-xs text-red-500">
                {errors[input.name]?.message}
              </p>
            )}
          </div>

          <input
            type={input.type}
            disabled={input.disabled}
            className="rounded-lg border p-2 text-sm disabled:bg-gray-100"
            {...register(input.name, {
              validate:
                input.name === "confirmPassword"
                  ? (value) =>
                      value === getValues("newPassword") ||
                      "Passwords do not match"
                  : undefined,
            })}
          />
        </div>
      ))}

      {/* Buttons */}
      <div className="col-span-2 mt-6 flex items-center gap-3">
        <button
          type="submit"
          className="rounded-lg bg-gray-700 px-5 py-2 text-sm text-white"
        >
          {isPending ? "Saving Changes" : "Update Profile"}
        </button>

        {isNewUser && (
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-lg border px-5 py-2 text-sm"
          >
            Skip for now
          </button>
        )}
      </div>
    </form>
  );
}
export default ProfileForm;
