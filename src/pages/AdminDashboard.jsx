import { useSelector } from "react-redux";
import merchants from "../data/merchants.json";

export default function AdminDashboard() {
  const users = useSelector((s) => s.users.list || []);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card">
        <h2 className="section-title">Manage Users (from seed + signups)</h2>
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{u.id}</td>
                  <td className="py-2 pr-4">{u.name}</td>
                  <td className="py-2 pr-4">
                    {u.email || u.identifier || "-"}
                  </td>
                  <td className="py-2 pr-4 capitalize">{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Merchants</h2>
        <div className="overflow-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="py-2 pr-4">ID</th>
                <th className="py-2 pr-4">Store</th>
                <th className="py-2 pr-4">Owner</th>
                <th className="py-2 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {merchants.map((m) => (
                <tr key={m.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{m.id}</td>
                  <td className="py-2 pr-4">{m.storeName}</td>
                  <td className="py-2 pr-4">{m.owner}</td>
                  <td className="py-2 pr-4">
                    <span
                      className={
                        "px-2 py-1 rounded-full text-xs " +
                        (m.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700")
                      }
                    >
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
