import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, updateProfile } from '../../features/Profile/thunks';
import type { AppDispatch, RootState } from '../../store/store';
import { FONTS } from '../../uiconstants/constants';
import toast from 'react-hot-toast';
import Loader from '../../components/shared/Loader';
import { User, Mail, Phone, MapPin, Shield, Lock, Save, Edit2, X } from 'lucide-react';

const Profile = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { profile, isLoading, isUpdating } = useSelector((state: RootState) => state.profile);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    role: '',
    password: '',
  });

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      const p = profile.admin || profile.data || profile;
      setFormData((prev) => ({
        ...prev,
        name: p.name || '',
        email: p.email || '',
        phone: p.phone || '',
        address: p.address || '',
        role: p.role || '',
      }));
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    if (profile) {
      const p = profile.admin || profile.data || profile;
      setFormData((prev) => ({
        ...prev,
        name: p.name || '',
        email: p.email || '',
        phone: p.phone || '',
        address: p.address || '',
        role: p.role || '',
        password: '',
      }));
    }
    setIsEditing(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: any = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
      };
      
      if (formData.password) {
        payload.password = formData.password;
      }

      await dispatch(updateProfile(payload)).unwrap();
      toast.success('Profile updated successfully!');
      setFormData((prev) => ({ ...prev, password: '' }));
      setIsEditing(false);
      dispatch(fetchProfile());
    } catch (error: any) {
      toast.error(error || 'Failed to update profile');
    }
  };

  if (isLoading && !profile) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Loader text="Loading profile..." />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-8">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gray-50 border-4 border-white shadow-sm flex items-center justify-center text-3xl font-bold text-gray-400">
            {formData.name ? formData.name.charAt(0).toUpperCase() : <User size={40} />}
          </div>
          <div>
            <h1 style={FONTS.header} className="text-2xl font-bold text-gray-900">Admin Profile</h1>
            <p className="text-gray-500 text-sm">Review and manage your administrative account details.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-xl hover:bg-gray-800 transition-all font-bold shadow-lg shadow-black/5"
            >
              <Edit2 size={16} />
              <span>Edit Profile</span>
            </button>
          ) : (
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-all font-bold"
            >
              <X size={16} />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns - Form Data */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Basic Information */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-4">
              <User size={18} className="text-gray-400" />
              <h2 className="font-bold text-gray-800">Basic Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`w-full px-4 py-2.5 border rounded-xl outline-none transition-all ${
                    isEditing 
                      ? 'bg-white border-gray-300 focus:ring-2 focus:ring-black focus:border-black' 
                      : 'bg-gray-50 border-gray-100 text-gray-500 cursor-not-allowed'
                  }`}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <div className="relative">
                  <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${isEditing ? 'text-gray-400' : 'text-gray-300'}`} size={16} />
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-xl outline-none transition-all ${
                      isEditing 
                        ? 'bg-white border-gray-300 focus:ring-2 focus:ring-black focus:border-black' 
                        : 'bg-gray-50 border-gray-100 text-gray-500 cursor-not-allowed'
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Role</label>
                <div className="relative">
                  <Shield className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                  <input
                    type="text"
                    value={formData.role || 'Admin'}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed outline-none capitalize"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-4">
              <MapPin size={18} className="text-gray-400" />
              <h2 className="font-bold text-gray-800">Location Details</h2>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEditing}
                rows={3}
                className={`w-full px-4 py-3 border rounded-xl outline-none transition-all resize-none ${
                  isEditing 
                    ? 'bg-white border-gray-300 focus:ring-2 focus:ring-black focus:border-black' 
                    : 'bg-gray-50 border-gray-100 text-gray-500 cursor-not-allowed'
                }`}
                placeholder={isEditing ? "Enter your address..." : "No address provided"}
              />
            </div>
          </div>
        </div>

        {/* Right Column - Security & Save */}
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <div className="flex items-center gap-2 border-b border-gray-50 pb-4">
              <Lock size={18} className="text-gray-400" />
              <h2 className="font-bold text-gray-800">Security</h2>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Update Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={isEditing ? "••••••••" : "Protected"}
                  className={`w-full px-4 py-2.5 border rounded-xl outline-none transition-all ${
                    isEditing 
                      ? 'bg-white border-gray-300 focus:ring-2 focus:ring-black focus:border-black' 
                      : 'bg-gray-50 border-gray-100 text-gray-500 cursor-not-allowed'
                  }`}
                />
                {isEditing && <p className="text-[11px] text-gray-400">Keep blank to maintain your current password.</p>}
              </div>
            </div>

            {isEditing && (
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-black text-white rounded-xl hover:bg-gray-800 active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all font-bold shadow-lg shadow-black/10"
                >
                  {isUpdating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      <span>Save Profile</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Need Help Note */}
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 shadow-sm">
            <h3 className="text-sm font-bold text-blue-900 mb-2">Need help?</h3>
            <p className="text-xs text-blue-700 leading-relaxed">
              If you have any issues with your account or need to change your registered email, please contact the system administrator.
            </p>
          </div>

          {!isEditing && (
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-2">Account Status</h3>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>Active and Verified</span>
              </div>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default Profile;
