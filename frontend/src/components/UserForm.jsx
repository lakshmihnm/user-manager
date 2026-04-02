import { useState } from 'react';
import { createUser } from '../api/users';
import '../styles/UserForm.scss';

const ROLES = ['Admin', 'Developer', 'Designer', 'Manager', 'Analyst', 'QA Engineer', 'DevOps', 'Other'];

const initialState = { id: '', name: '', role: '' };

export default function UserForm({ onUserCreated }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.id.trim()) e.id = 'User ID is required';
    else if (!/^[a-zA-Z0-9_-]+$/.test(form.id.trim())) e.id = 'Only letters, numbers, _ and - allowed';
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.role) e.role = 'Role is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }

    setLoading(true);
    setFeedback(null);
    try {
      await createUser({ id: form.id.trim(), name: form.name.trim(), role: form.role });
      setFeedback({ type: 'success', msg: `User "${form.name.trim()}" created successfully!` });
      setForm(initialState);
      onUserCreated();
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong. Please try again.';
      setFeedback({ type: 'error', msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="user-form-section">
      <div className="section-title">Create User</div>
      <div className="user-form-card">
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="id">User ID</label>
            <input
              id="id" name="id" type="text"
              placeholder="e.g. usr_001"
              value={form.id} onChange={handleChange}
              className={errors.id ? 'error' : ''}
              autoComplete="off"
            />
            {errors.id && <span className="field-error">{errors.id}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name" name="name" type="text"
              placeholder="e.g. Jane Smith"
              value={form.name} onChange={handleChange}
              className={errors.name ? 'error' : ''}
              autoComplete="off"
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="role">Role</label>
            <select
              id="role" name="role"
              value={form.role} onChange={handleChange}
              className={errors.role ? 'error' : ''}
            >
              <option value="">Select a role...</option>
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            {errors.role && <span className="field-error">{errors.role}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button className="btn-create" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating...' : '+ Create User'}
          </button>
          {feedback && (
            <div className={`form-feedback ${feedback.type}`}>{feedback.msg}</div>
          )}
        </div>
      </div>
    </section>
  );
}