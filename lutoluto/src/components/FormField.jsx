export default function FormField({ label, id, type = "text", value, onChange, autoComplete, placeholder }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm text-neutral-700">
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
        className="w-full rounded-sm border border-transparent bg-neutral-200 px-3 py-2 text-neutral-900 focus:border-neutral-400 focus:bg-white focus:outline-none"
      />
    </div>
  );
}
