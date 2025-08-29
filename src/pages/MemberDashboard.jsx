import { useSelector } from "react-redux";
import members from "../data/members.json";

export default function MemberDashboard() {
  const { user } = useSelector((s) => s.auth);
  const users = useSelector((s) => s.users.list || []);
  const me = users.find(u => u.email === user?.email || u.id === user?.id) || members[0];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section className="card">
        <h2 className="section-title">Points Summary</h2>
        <div className="text-4xl font-bold">{me.points || 0}</div>
        <div className="text-gray-600 mt-1">Current Tier: <span className="font-semibold">{me.tier || 'Bronze'}</span></div>
      </section>

      <section className="card">
        <h2 className="section-title">Profile</h2>
        <div className="text-sm text-gray-700 space-y-1">
          <div><span className="font-medium">Identifier:</span> {user?.identifier || user?.email || '-'}</div>
          <div><span className="font-medium">Member Name:</span> {me.name}</div>
          <div><span className="font-medium">Member ID:</span> #{me.id}</div>
        </div>
      </section>
    </div>
  );
}
