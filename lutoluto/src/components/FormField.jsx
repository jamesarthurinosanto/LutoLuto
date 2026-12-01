export default function FormField({ label, id, type = "text", value, onChange, autoComplete }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block mb-1">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required
        className="w-full border px-2 py-1"
      />
    </div>
  );
}
