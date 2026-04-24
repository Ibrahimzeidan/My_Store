import { useEffect, useState } from 'react';

import MessageBox from '../components/MessageBox';
import ProtectedPage from '../components/ProtectedPage';
import {
  changePassword,
  createAddress,
  deleteAddress,
  getAddresses,
  getProfile,
  updateAddress,
  updateProfile,
} from '../services/auth';

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    address: '',
  });
  const [addresses, setAddresses] = useState([]);
  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [addressForm, setAddressForm] = useState({
    id: null,
    label: 'Home',
    full_name: '',
    street: '',
    city: '',
    country: '',
    postal_code: '',
    phone_number: '',
    is_default: true,
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const [profileData, addressData] = await Promise.all([getProfile(), getAddresses()]);
        setFormData(profileData);
        setAddresses(addressData);
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadProfile();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const data = await updateProfile(formData);
      setFormData(data);
      setMessage('Profile updated successfully.');
      setError('');
    } catch (updateError) {
      setError(updateError.message);
      setMessage('');
    }
  }

  function handleAddressChange(event) {
    const { name, value, type, checked } = event.target;
    setAddressForm((currentData) => ({
      ...currentData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  function handlePasswordChange(event) {
    const { name, value } = event.target;
    setPasswordForm((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleAddressSubmit(event) {
    event.preventDefault();

    try {
      const savedAddress = addressForm.id
        ? await updateAddress(addressForm.id, addressForm)
        : await createAddress(addressForm);

      const refreshedAddresses = await getAddresses();
      setAddresses(refreshedAddresses);
      setAddressForm({
        id: null,
        label: 'Home',
        full_name: '',
        street: '',
        city: '',
        country: '',
        postal_code: '',
        phone_number: '',
        is_default: false,
      });
      setMessage(savedAddress.id ? 'Address saved successfully.' : 'Address saved successfully.');
      setError('');
    } catch (addressError) {
      setError(addressError.message);
      setMessage('');
    }
  }

  async function handleDeleteAddress(addressId) {
    try {
      await deleteAddress(addressId);
      setAddresses(await getAddresses());
      setMessage('Address deleted successfully.');
      setError('');
    } catch (addressError) {
      setError(addressError.message);
      setMessage('');
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();

    try {
      await changePassword(passwordForm);
      setPasswordForm({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });
      setMessage('Password updated successfully.');
      setError('');
    } catch (passwordError) {
      setError(passwordError.message);
      setMessage('');
    }
  }

  function startEditingAddress(address) {
    setAddressForm({
      id: address.id,
      label: address.label,
      full_name: address.full_name,
      street: address.street,
      city: address.city,
      country: address.country,
      postal_code: address.postal_code || '',
      phone_number: address.phone_number || '',
      is_default: address.is_default,
    });
  }

  return (
    <ProtectedPage>
      <div className="stack">
        <form className="form-card" onSubmit={handleSubmit}>
          <h1>Profile</h1>

          {message && <MessageBox variant="success">{message}</MessageBox>}
          {error && <MessageBox variant="error">{error}</MessageBox>}

          <label>
            Username
            <input name="username" value={formData.username} onChange={handleChange} required />
          </label>

          <label>
            First name
            <input name="first_name" value={formData.first_name} onChange={handleChange} />
          </label>

          <label>
            Last name
            <input name="last_name" value={formData.last_name} onChange={handleChange} />
          </label>

          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Phone number
            <input name="phone_number" value={formData.phone_number} onChange={handleChange} />
          </label>

          <label>
            Address
            <textarea name="address" value={formData.address} onChange={handleChange} />
          </label>

          <button className="button w-full sm:w-auto" type="submit">
            Save Profile
          </button>
        </form>

        <form className="form-card" onSubmit={handlePasswordSubmit}>
          <h2>Change Password</h2>

          <label>
            Current password
            <input
              name="current_password"
              type="password"
              value={passwordForm.current_password}
              onChange={handlePasswordChange}
              required
            />
          </label>

          <label>
            New password
            <input
              name="new_password"
              type="password"
              value={passwordForm.new_password}
              onChange={handlePasswordChange}
              required
            />
          </label>

          <label>
            Confirm new password
            <input
              name="confirm_password"
              type="password"
              value={passwordForm.confirm_password}
              onChange={handlePasswordChange}
              required
            />
          </label>

          <button className="button w-full sm:w-auto" type="submit">
            Update Password
          </button>
        </form>

        <div className="checkout-grid">
          <form className="form-card" onSubmit={handleAddressSubmit}>
            <h2>Address Management</h2>

            <label>
              Label
              <input name="label" value={addressForm.label} onChange={handleAddressChange} required />
            </label>

            <label>
              Full name
              <input name="full_name" value={addressForm.full_name} onChange={handleAddressChange} required />
            </label>

            <label>
              Street
              <input name="street" value={addressForm.street} onChange={handleAddressChange} required />
            </label>

            <label>
              City
              <input name="city" value={addressForm.city} onChange={handleAddressChange} required />
            </label>

            <label>
              Country
              <input name="country" value={addressForm.country} onChange={handleAddressChange} required />
            </label>

            <label>
              Postal code
              <input name="postal_code" value={addressForm.postal_code} onChange={handleAddressChange} />
            </label>

            <label>
              Phone number
              <input name="phone_number" value={addressForm.phone_number} onChange={handleAddressChange} />
            </label>

            <label className="checkbox-row">
              <input
                type="checkbox"
                name="is_default"
                checked={addressForm.is_default}
                onChange={handleAddressChange}
              />
              Save as default address
            </label>

            <button className="button w-full sm:w-auto" type="submit">
              {addressForm.id ? 'Update Address' : 'Add Address'}
            </button>
          </form>

          <div className="summary-box">
            <h2>Saved Addresses</h2>
            <div className="stack">
              {addresses.map((address) => (
                <div key={address.id} className="list-card">
                  <div>
                    <h3>{address.label}</h3>
                    <p>{address.full_name}</p>
                    <p>{address.street}, {address.city}, {address.country}</p>
                    {address.is_default && <p>Default address</p>}
                  </div>
                  <div className="row-actions">
                    <button className="button button-secondary" type="button" onClick={() => startEditingAddress(address)}>
                      Edit
                    </button>
                    <button className="button button-secondary" type="button" onClick={() => handleDeleteAddress(address.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {addresses.length === 0 && <MessageBox>No saved addresses yet.</MessageBox>}
            </div>
          </div>
        </div>
      </div>
    </ProtectedPage>
  );
}
