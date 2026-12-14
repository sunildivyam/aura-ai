const transactions = [
  {
    id: "TXN-84291",
    customer: "Olivia Rhye",
    initials: "OR",
    product: "Enterprise plan",
    date: "Dec 12, 2026",
    amount: "$1,200.00",
    status: "Completed",
  },
  {
    id: "TXN-84290",
    customer: "Phoenix Baker",
    initials: "PB",
    product: "Growth plan",
    date: "Dec 12, 2026",
    amount: "$480.00",
    status: "Completed",
  },
  {
    id: "TXN-84289",
    customer: "Lana Steiner",
    initials: "LS",
    product: "Starter plan",
    date: "Dec 11, 2026",
    amount: "$120.00",
    status: "Pending",
  },
  {
    id: "TXN-84288",
    customer: "Demi Wilkinson",
    initials: "DW",
    product: "Enterprise plan",
    date: "Dec 11, 2026",
    amount: "$1,200.00",
    status: "Completed",
  },
];

export function RecentTransactions() {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h3 className="font-semibold text-slate-950">Recent transactions</h3>
          <p className="mt-1 text-sm text-slate-500">
            Latest activity across your workspace
          </p>
        </div>
        <span className="text-xs font-medium text-violet-700">Demo data</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500">
              <th className="px-6 py-3 font-medium">Customer</th>
              <th className="px-6 py-3 font-medium">Product</th>
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-slate-50/70">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-xs font-semibold text-violet-700">
                      {transaction.initials}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">
                        {transaction.customer}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {transaction.id}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-slate-600">
                  {transaction.product}
                </td>

                <td className="px-6 py-4 text-slate-500">{transaction.date}</td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                      transaction.status === "Completed"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {transaction.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-right font-semibold text-slate-800">
                  {transaction.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-slate-100 px-6 py-3">
        <p className="text-xs text-slate-400">
          Sample transactions for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
