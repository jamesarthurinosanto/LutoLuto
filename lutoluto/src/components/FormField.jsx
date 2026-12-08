export default function FormField({ label, id, type = "text", value, onChange, autoComplete, placeholder }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required
        className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
      />
    </div>
  );
}
