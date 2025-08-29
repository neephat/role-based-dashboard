import { useMemo, useState } from "react";
import purchasesData from "../data/purchases.json";
import notifications from "../data/notifications.json";
import { useSelector } from "react-redux";

export default function MerchantDashboard() {
  const [purchases, setPurchases] = useState(purchasesData);
  const [query, setQuery] = useState("");
  const [rate, setRate] = useState(5);
  const [loadingId, setLoadingId] = useState(null);
  const users = useSelector((s) => s.users.list || []);

  const approve = (id) => {
    setLoadingId(id);
    setTimeout(() => {
      setPurchases((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: "approved" } : p))
      );
      setLoadingId(null);
    }, 600);
  };

  const setContributionRate = (e) => {
    e.preventDefault();
    alert(`Saved contribution rate: ${rate}%`);
  };

  const lookup = users.filter(
    (u) =>
      (u.name && u.name.toLowerCase().includes(query.toLowerCase())) ||
      (u.email && u.email.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <section className="card lg:col-span-2">
        <h2 className="section-title">Approve Purchases</h2>

        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Customer</th>
                <th className="py-2 pr-4">Amount</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((p) => (
                <tr key={p.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{p.id}</td>
                  <td className="py-2 pr-4">{p.customer}</td>
                  <td className="py-2 pr-4">${p.amount.toFixed(2)}</td>
                  <td className="py-2 pr-4">
                    <span
                      className={
                        "px-2 py-1 rounded-full text-xs " +
                        (p.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : p.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700")
                      }
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="py-2 pr-4">
                    <button
                      className="btn-primary disabled:opacity-50"
                      onClick={() => approve(p.id)}
                      disabled={p.status === "approved" || loadingId === p.id}
                    >
                      {loadingId === p.id
                        ? "Approving..."
                        : p.status === "approved"
                        ? "Approved"
                        : "Approve"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card space-y-6 max-h-[85vh] overflow-y-auto">
        <div>
          <h2 className="section-title">Set Contribution Rate</h2>
          <form
            onSubmit={setContributionRate}
            className="flex items-center gap-2"
          >
            <input
              type="number"
              min="0"
              max="100"
              className="input"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
            <span className="text-gray-600">%</span>
            <button className="btn-primary">Save</button>
          </form>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <input
            className="input"
            placeholder="Search customer..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <h2 className="section-title">Lookup Customer</h2>
          <p className="text-sm text-gray-600 mb-2">
            Searches registered users seeded from <code>data/users.json</code>{" "}
            and signups.
          </p>
          <ul className="space-y-2">
            {lookup.length === 0 && (
              <li className="text-sm text-gray-500">No matches</li>
            )}
            {lookup.map((u) => (
              <li key={u.id} className="p-3 bg-gray-100 rounded-xl text-sm">
                <div className="font-medium">{u.name}</div>
                <div className="text-xs text-gray-600">
                  {u.email || u.identifier || "-"}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="section-title">Notifications</h2>
          <ul className="space-y-2">
            {notifications.map((n) => (
              <li key={n.id} className="p-3 bg-gray-100 rounded-xl text-sm">
                <span className="font-medium">{n.type}:</span> {n.message}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
