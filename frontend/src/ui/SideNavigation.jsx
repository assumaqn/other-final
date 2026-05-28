import { GoSignOut } from "react-icons/go";
import { useLogOut } from "../features/authentication/useLogOut";
import { Logo } from "./Logo";
import NavLinks from "./NavLinks";
import SpinnerMini from "./SpinnerMini";

function SideNavigation({ navLinks }) {
  const { signOut, isPending } = useLogOut();
  function handleLogout() {
    signOut({
      showToast: true,
    });
  }
  return (
    <aside className="sticky top-0 flex h-screen w-52 flex-col border-r border-white/10 bg-[#0F4C5C] shadow-2xl dark:bg-slate-950">
      <div className="px-6 py-4 text-xl font-extrabold text-white">
        <Logo />
      </div>

      <NavLinks navLinks={navLinks} />

      <div className="mt-auto pb-8">
        <button
          href="#"
          className="mx-4 flex gap-3 px-4 py-3 text-white/60"
          onClick={() => handleLogout()}
        >
          {isPending ? (
            <div className="flex items-center justify-center gap-2">
              <SpinnerMini />
              Signing Out
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <GoSignOut />
              Sign Out
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}

export default SideNavigation;
