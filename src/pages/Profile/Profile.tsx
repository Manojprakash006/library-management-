import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, updateProfile } from '../../features/Profile/thunks';
import type { AppDispatch, RootState } from '../../store/store';
import { FONTS } from '../../uiconstants/constants';
import toast from 'react-hot-toast';
import Loader from '../../components/shared/Loader';

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { profile, isLoading, isUpdating } = useSelector((state: RootState) => state.profile);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      // In case the API wraps the payload in `data` or `admin`
      const p = profile.admin || profile.data || profile;
      setFormData({
        name: p.name || '',
        email: p.email || '',
      });
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(updateProfile(formData)).unwrap();
      toast.success('Profile updated successfully!');
      dispatch(fetchProfile());
    } catch (error: any) {
      toast.error(error || 'Failed to update profile');
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 mt-8">
      <h2 style={{ ...FONTS.header }} className="text-2xl font-bold mb-6 text-gray-800">
        Admin Profile
      </h2>

      {isLoading && !profile ? (
        <Loader text="Loading profile..." className="min-h-[200px]" />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg bg-gray-50 focus:outline-none cursor-not-allowed"
              readOnly
              title="Email cannot be changed"
            />
          </div>
          {/* Telephone and Address UI elements removed per specific backend constraints */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={isUpdating}
              className="px-6 py-2 bg-[#0A0A0A] text-white rounded-lg hover:bg-black/90 disabled:opacity-50 transition-colors"
            >
              {isUpdating ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
