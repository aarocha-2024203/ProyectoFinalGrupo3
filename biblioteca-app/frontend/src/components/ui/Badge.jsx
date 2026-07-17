const variants = {
  success: 'bg-success/10 text-success border-success/20',
  danger: 'bg-danger/10 text-danger border-danger/20',
  warning: 'bg-warning/10 text-warning-dark border-warning/20',
  info: 'bg-primary/10 text-primary border-primary/20',
  gray: 'bg-gray-100 text-gray-600 border-gray-200',
}

export default function Badge({ children, variant = 'info', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}