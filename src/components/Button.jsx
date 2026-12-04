import "../styles/button.css";

export default function Button({
  label,
  href,
  variant = "primary"
}) {
  return (
    <a
      href={href}
      className={`btn btn-${variant}`}
    >
      {label}
    </a>
  );
}