export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="text-center py-16 px-6">
      <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
        {Icon && <Icon size={28} className="text-surface-400" />}
      </div>
      <h3 className="text-lg font-semibold text-surface-800 mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-surface-400 mb-6 max-w-sm mx-auto">
          {description}
        </p>
      )}
      {action}
    </div>
  );
};

export const StatusBadge = ({ status }) => {
  const map = {
    WAITING_PAYMENT: {
      label: "Waiting Payment",
      cls: "bg-yellow-100 text-yellow-700",
    },
    PENDING: { label: "Pending", cls: "bg-blue-100 text-blue-700" },
    CONFIRMED: { label: "Confirmed", cls: "bg-green-100 text-green-700" },
    COMPLETED: { label: "Completed", cls: "bg-surface-100 text-surface-600" },
    CANCELLED: { label: "Cancelled", cls: "bg-red-100 text-red-600" },
    UNPAID: { label: "Unpaid", cls: "bg-yellow-100 text-yellow-700" },
    PAID: { label: "Paid", cls: "bg-green-100 text-green-700" },
    EXPIRED: { label: "Expired", cls: "bg-red-100 text-red-600" },
  };
  const { label, cls } = map[status] || {
    label: status,
    cls: "bg-surface-100 text-surface-800",
  };

  return <span className={`badge ${cls}`}>{label}</span>;
};
