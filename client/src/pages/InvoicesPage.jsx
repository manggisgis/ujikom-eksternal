import { useState, useEffect } from "react";
import axios from "axios";

const InvoicesPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/transactions",
        );
        setTransactions(response.data);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-rose-100 border-t-rose-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 h-full flex flex-col bg-stone-50 overflow-y-auto">
      <h1 className="text-3xl font-bold text-stone-900 mb-6">Invoices</h1>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden max-w-5xl">
        <table className="w-full text-left">
          <thead className="bg-orange-100 border-b border-stone-200">
            <tr>
              <th className="p-4 font-bold text-stone-600">ID</th>
              <th className="p-4 font-bold text-stone-600">Date</th>
              <th className="p-4 font-bold text-stone-600">Items</th>
              <th className="p-4 font-bold text-stone-600 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-8 text-center text-stone-400">
                  No invoices found.
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-stone-50 last:border-none hover:bg-stone-50 transition-colors"
                >
                  <td className="p-4 text-stone-500">#{transaction.id}</td>
                  <td className="p-4 font-medium text-stone-900">
                    {new Date(transaction.created_at).toLocaleString()}
                  </td>
                  <td className="p-4 text-stone-600">
                    <ul className="list-disc list-inside">
                      {transaction.items &&
                        transaction.items.map((item, idx) => (
                          <li key={idx} className="text-sm">
                            {item.quantity}x {item.name}
                          </li>
                        ))}
                    </ul>
                  </td>
                  <td className="p-4 text-right font-bold text-rose-600">
                    Rp {Number(transaction.total_amount).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoicesPage;
