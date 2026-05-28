export function Avatar({ avatar }) {
  return (
    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-300 font-bold text-white">
      <img
        src={avatar}
        alt="the profile photo of the current user"
        className="h-20 w-20 rounded-full border object-cover"
      />
    </div>
  );
}
