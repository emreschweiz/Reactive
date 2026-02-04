export default function TabButton({ label, isActive, onClick }) {
  return (
    <button
      className={`tab-btn${isActive ? " active" : ""}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}
