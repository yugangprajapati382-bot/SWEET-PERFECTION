import useFetch from "../../hooks/useFetch.js";
import { Loader, ErrorBox } from "../Status.jsx";
import { money } from "../../services/api.js";

export default function AdminCustomers() {
  const { data, loading, error, reload } = useFetch("/admin/customers");
  return (
    <div className="table-wrap wide">
      {loading && <Loader />}
      {error && <ErrorBox message={error} onRetry={reload} />}
      {data && (
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Orders</th><th>Spent</th></tr></thead>
          <tbody>
            {data.map((u) => <tr key={u._id}><td>{u.name}</td><td>{u.email}</td><td>{u.phone}</td><td>{new Date(u.createdAt).toLocaleDateString("en-IN")}</td><td>{u.orders}</td><td>{money(u.spent)}</td></tr>)}
            {!data.length && <tr><td colSpan="6" className="muted">No customers yet.</td></tr>}
          </tbody>
        </table>
      )}
    </div>
  );
}
