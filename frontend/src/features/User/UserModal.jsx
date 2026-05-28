import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { useSignUp } from "./useSignUp";

function UserModal({ onSetModal }) {
  const { signUp, isPending } = useSignUp({ onSetModal });
  const { register, handleSubmit } = useForm();

  function onSubmit(data) {
    const ImageFile = data.file[0];
    if (!data) return;

    signUp({
      email: data.email,
      password: data.password,
      fullName: data.name,
      role: data.role,
      avatar: ImageFile,
    });
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <motion.div
          className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div className="mb-4 space-y-1.5">
            <h2 className="text-2xl font-semibold">Add User</h2>
            <p className="text-muted-foreground text-sm">
              Invite a new team member.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <input
                disabled={isPending}
                {...register("name", {
                  required: "This field is required",
                })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <input
                disabled={isPending}
                type="email"
                {...register("email", {
                  required: "This field is required",
                })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Password</label>
              <input
                disabled={isPending}
                type="password"
                {...register("password", {
                  required: "This field is required",
                })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <select
                disabled={isPending}
                {...register("role")}
                className="w-full rounded-md border px-3 py-2 text-sm"
              >
                <option value="manager">Manager</option>
                <option value="staff">Staff</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Image</label>
              <input
                disabled={isPending}
                type="file"
                {...register("file", {
                  required: "This field is required",
                })}
                className="w-full rounded-md border px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => onSetModal(false)}
                className="h-9 rounded-md border px-4 text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="h-9 rounded-md bg-blue-600 px-4 text-sm text-white"
              >
                {isPending ? "Adding..." : "Add User"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default UserModal;
