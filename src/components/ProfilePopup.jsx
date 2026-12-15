import { useState } from 'react';
import { getDatabase, ref, set } from 'firebase/database';

const ACCOUNT_TYPES = ['Student account', 'Teacher account', 'Personal account'];

export default function ProfilePopup(props) {
  const { profile, userId, email, onClose, onSignOut, signingOut, signOutError } = props;

  // Copy of the profile that the form edits. The real profile only changes when the user saves.
  const [formData, setFormData] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();

    if (firstName === '' || lastName === '') {
      setError('Please enter your first and last name.');
      return;
    }

    setSaving(true);
    setError('');
    const newProfile = { firstName: firstName, lastName: lastName, accountType: formData.accountType };
    // Each user has their own profile under their account id
    set(ref(getDatabase(), 'users/' + userId + '/profile'), newProfile)
      .then(() => {
        setSaving(false);
        onClose();
      })
      .catch(() => {
        setSaving(false);
        setError('Could not save your profile. Please try again.');
      });
  };

  const typeOptions = ACCOUNT_TYPES.map((type) => {
    return <option key={type} value={type}>{type}</option>;
  });

  return (
    <section className="profile-popup" id="profile" aria-labelledby="profile-title">
      <div className="panel-heading">
        <h2 id="profile-title">Your profile</h2>
        <button className="text-link close-button" type="button" aria-label="Close profile" onClick={onClose}>✕</button>
      </div>
      <p className="profile-email">Signed in as {email}</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="profile-first-name">First name</label>
          <input
            id="profile-first-name"
            name="firstName"
            type="text"
            autoComplete="given-name"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="profile-last-name">Last name</label>
          <input
            id="profile-last-name"
            name="lastName"
            type="text"
            autoComplete="family-name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>
        <div className="field">
          <label htmlFor="profile-account-type">Account type</label>
          <select
            id="profile-account-type"
            name="accountType"
            value={formData.accountType}
            onChange={handleChange}
          >
            {typeOptions}
          </select>
        </div>

        {error && <p className="form-error" role="alert">{error}</p>}

        <button className="button" type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
      </form>

      <button className="text-link sign-out-button" type="button" onClick={onSignOut} disabled={signingOut}>
        {signingOut ? 'Signing out…' : 'Sign out'}
      </button>
      {signOutError && <p className="form-error" role="alert">{signOutError}</p>}
    </section>
  );
}