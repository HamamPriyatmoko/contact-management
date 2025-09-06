'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

// Komponen Ikon sederhana
const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);
const LogoutIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
    />
  </svg>
);
const PlusIcon = () => (
  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
    />
  </svg>
);
const EditIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"
    />
  </svg>
);
const DeleteIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add', 'edit', 'delete'
  const [currentTarget, setCurrentTarget] = useState(null); // Bisa contact object atau user object
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', phone: '' });

  // ## 1. AUTHENTICATION & DATA FETCHING ##
  const fetchUserAndContacts = useCallback(async () => {
    try {
      // Cek sesi user
      const userRes = await fetch('/api/user/current');
      if (!userRes.ok) throw new Error('Not authenticated');
      const userData = await userRes.json();
      setUser(userData.data);

      // Ambil data kontak
      const contactsRes = await fetch(`/api/contacts?search=${searchTerm}`);
      const contactsData = await contactsRes.json();
      setContacts(contactsData.data);
    } catch (error) {
      router.push('/login'); // Redirect jika tidak terautentikasi
    } finally {
      setIsLoading(false);
    }
  }, [router, searchTerm]);

  useEffect(() => {
    fetchUserAndContacts();
  }, [fetchUserAndContacts]);

  // ## 2. EVENT HANDLERS (Modals, Forms, Actions) ##
  const handleOpenModal = (type, target = null) => {
    setModalType(type);
    setCurrentTarget(target);
    if (type === 'add') {
      setFormData({ first_name: '', last_name: '', email: '', phone: '' });
    } else if (type === 'edit' && target) {
      setFormData({
        first_name: target.first_name || '',
        last_name: target.last_name || '',
        email: target.email || '',
        phone: target.phone || '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCurrentTarget(null);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const isEditing = modalType === 'edit';
    const url = isEditing ? `/api/contacts/${currentTarget.id}` : '/api/contacts';
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Gagal menyimpan kontak');

      handleCloseModal();
      fetchUserAndContacts(); // Refresh data
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDelete = async () => {
    if (modalType === 'delete' && currentTarget) {
      try {
        const res = await fetch(`/api/contacts/${currentTarget.id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('Gagal menghapus kontak');

        handleCloseModal();
        fetchUserAndContacts(); // Refresh data
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const handleLogout = async () => {
    if (confirm('Apakah Anda yakin ingin logout?')) {
      try {
        await fetch('/api/user/logout', { method: 'DELETE' });
        router.push('/login');
      } catch (error) {
        alert('Logout gagal.');
      }
    }
  };

  // ## 3. RENDER LOGIC ##
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-2xl font-bold text-indigo-600">
              Contactify
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Hi, {user?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center text-gray-500 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors">
                <LogoutIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Kontak</h1>
          <div className="w-full md:w-auto flex gap-2">
            <input
              type="search"
              placeholder="Cari kontak..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={() => handleOpenModal('add')}
              className="flex-shrink-0 flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              <PlusIcon />
              <span>Kontak</span>
            </button>
          </div>
        </div>

        {/* Contact List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.length > 0 ? (
            contacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-white p-6 rounded-lg shadow transition hover:shadow-lg">
                <div className="flex flex-col">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {contact.first_name} {contact.last_name}
                  </h3>
                  <p className="text-gray-500 mt-1">{contact.email}</p>
                  <p className="text-gray-700 mt-1">{contact.phone}</p>
                  <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
                    <button
                      onClick={() => handleOpenModal('edit', contact)}
                      className="p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-indigo-50">
                      <EditIcon />
                    </button>
                    <button
                      onClick={() => handleOpenModal('delete', contact)}
                      className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50">
                      <DeleteIcon />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 mt-10">
              Anda belum memiliki kontak. Silakan tambahkan satu!
            </p>
          )}
        </div>
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
            {modalType === 'delete' ? (
              <>
                <h2 className="text-2xl font-bold mb-4">Hapus Kontak</h2>
                <p>
                  Apakah Anda yakin ingin menghapus kontak{' '}
                  <strong>
                    {currentTarget.first_name} {currentTarget.last_name}
                  </strong>
                  ?
                </p>
                <div className="flex justify-end space-x-4 mt-8">
                  <button
                    onClick={handleCloseModal}
                    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                    Batal
                  </button>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                    Hapus
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <h2 className="text-2xl font-bold mb-6">
                  {modalType === 'add' ? 'Tambah Kontak Baru' : 'Edit Kontak'}
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="first_name"
                    placeholder="Nama Depan"
                    value={formData.first_name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg"
                    required
                  />
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Nama Belakang"
                    value={formData.last_name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Telepon"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div className="flex justify-end space-x-4 mt-8">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                    Simpan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Tambahkan Link component jika belum ada di file ini
import Link from 'next/link';
