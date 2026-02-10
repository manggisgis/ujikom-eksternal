import React from "react";

const InvoiceModal = ({ isOpen, onClose, transaction }) => {
  if (!isOpen || !transaction) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white p-8 rounded-2xl w-full max-w-md shadow-2xl relative border border-stone-100">
        <div className="text-center mb-8 border-b border-stone-100 pb-6">
          <div className="inline-block p-3 rounded-full bg-orange-50 mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-orange-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-stone-900 tracking-tight">
            Invoice
          </h2>
          <p className="text-stone-500 text-sm mt-1">
            Transaction ID: #{transaction.id}
          </p>
          <p className="text-stone-500 text-sm">
            {formatDate(transaction.date)}
          </p>
        </div>
        <div className="mb-8">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200 text-left text-stone-500 uppercase tracking-wider text-xs">
                <th className="pb-3 font-semibold">Item</th>
                <th className="pb-3 text-right font-semibold">Qty</th>
                <th className="pb-3 text-right font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {transaction.items.map((item, index) => (
                <tr key={index}>
                  <td className="py-3 text-stone-800 font-medium">
                    {item.name}
                  </td>
                  <td className="py-3 text-right text-stone-500">
                    x{item.quantity}
                  </td>
                  <td className="py-3 text-right text-stone-800 font-medium">
                    {formatCurrency(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="border-t border-stone-200 pt-6 space-y-2">
          <div className="flex justify-between items-center text-2xl font-bold text-stone-900">
            <span>Total Paid</span>
            <span className="text-orange-600">
              {formatCurrency(transaction.total_amount)}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={onClose}
            className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 px-4 rounded-xl transition duration-200 shadow-lg hover:shadow-xl transform active:scale-95"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
