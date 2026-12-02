export default function Select({ label, id, className = '', children, ...props }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="label">
          {label}
        </label>
      )}
      <select id={id} className="input appearance-none" {...props}>
        {children}
      </select>
    </div>
  );
}
