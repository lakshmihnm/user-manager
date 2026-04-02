import { useState, useEffect, useCallback } from 'react';
import { getUsers, deleteUser } from '../api/users';
import '../styles/UserList.scss';

const getInitials = (name) =>
  name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

export default function UserList({ refreshTrigger }) {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [searchField, setSearchField] = useState('name');
  const [sortBy, setSortBy] = useState('created_at');
  const [order, setOrder] = useState('DESC');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getUsers({ search, searchField, sortBy, order });
      setUsers(res.data.users);
      setTotal(res.data.total);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [search, searchField, sortBy, order, refreshTrigger]);

  useEffect(() => {
    const t = setTimeout(fetchUsers, 300);
    return () => clearTimeout(t);
  }, [fetchUsers]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"?`)) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch {
      alert('Failed to delete user.');
    }
  };

  const toggleOrder = () => setOrder(o => (o === 'ASC' ? 'DESC' : 'ASC'));

  return (
    <section className="user-list-section">
      <div className="section-title">User Directory</div>

      <div className="list-controls">
        <div className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder={`Search by ${searchField}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          className="control-select"
          value={searchField}
          onChange={e => setSearchField(e.target.value)}
          title="Search field"
        >
          <option value="name">Search: Name</option>
          <option value="role">Search: Role</option>
        </select>

        <select
          className="control-select"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          title="Sort by"
        >
          <option value="created_at">Sort: Date</option>
          <option value="name">Sort: Name</option>
          <option value="id">Sort: ID</option>
        </select>

        <button
          className={`order-btn ${order === 'ASC' ? 'active' : ''}`}
          onClick={toggleOrder}
          title="Toggle order"
        >
          {order === 'ASC' ? '↑ Asc' : '↓ Desc'}
        </button>
      </div>

      <div className="results-meta">
        Showing <strong>{users.length}</strong> of <strong>{total}</strong> users
        {search && <> matching "<strong>{search}</strong>"</>}
      </div>

      {loading ? (
        <div className="loading">Loading users...</div>
      ) : users.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">◎</div>
          <p>{search ? 'No users match your search.' : 'No users yet. Create one above!'}</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Date Added</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user.id} style={{ animationDelay: `${i * 0.04}s` }} className="table-row">
                  <td>
                    <div className="cell-user">
                      <div className="avatar">{getInitials(user.name)}</div>
                      <div>
                        <div className="cell-name">{user.name}</div>
                        <div className="cell-id">{user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="role-badge">{user.role}</span></td>
                  <td className="cell-date">
                    {new Date(user.created_at).toLocaleDateString('en-IN', {
                      day: '2-digit', month: 'short', year: 'numeric'
                    })}
                  </td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(user.id, user.name)}
                      title="Delete user"
                    >✕ Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}