function Spinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="h-16 w-16 animate-spin rounded-full border-8 border-gray-300 border-t-blue-600"></div>
    </div>
  );
}

export default Spinner;
