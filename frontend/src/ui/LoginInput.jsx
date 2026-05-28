function LoginInput({ label, onchange, type, placeholder, disabled }) {
  return (
    <div>
      <label className="mb-1 block text-xs text-gray-600">{label}</label>
      <input
        type={type}
        autoFocus
        disabled={disabled}
        placeholder={placeholder}
        onChange={onchange}
        className="w-full border-b border-gray-300 bg-transparent py-2 text-sm outline-none focus:border-black"
      />
    </div>
  );
}

export default LoginInput;
