'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

const AddressIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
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
  const API_PORT = process.env.NEXT_PUBLIC_API_PORT;

  const [user, setUser] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [filters, setFilters] = useState({ name: '', email: '', phone: '' });
  const [pagination, setPagination] = useState({ page: 1, size: 10 });
  const [paging, setPaging] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentTarget, setCurrentTarget] = useState(null);
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', phone: '' });

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [addressFormData, setAddressFormData] = useState({
    street: '',
    city: '',
    province: '',
    country: '',
    postal_code: '',
  });
  const [editingAddress, setEditingAddress] = useState(null);

  const fetchUserAndContacts = useCallback(async () => {
    try {
      const userRes = await fetch(`${API_PORT}/api/user/current`, { credentials: 'include' });
      if (!userRes.ok) throw new Error('Not authenticated');
      const userData = await userRes.json();
      setUser(userData.data);

      const params = new URLSearchParams({ page: pagination.page, size: pagination.size });
      if (filters.name) params.append('name', filters.name);
      if (filters.email) params.append('email', filters.email);
      if (filters.phone) params.append('phone', filters.phone);

      const contactsRes = await fetch(`${API_PORT}/api/contacts?${params.toString()}`, {
        credentials: 'include',
      });
      const contactsData = await contactsRes.json();
      setContacts(contactsData.data);
      setPaging(contactsData.paging);
    } catch (error) {
      router.push('/login');
    } finally {
      setIsLoading(false);
    }
  }, [router, API_PORT, filters, pagination]);

  useEffect(() => {
    const handler = setTimeout(() => {
      fetchUserAndContacts();
    }, 500);
    return () => clearTimeout(handler);
  }, [fetchUserAndContacts]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  };

  const handleNextPage = () => {
    if (paging && pagination.page < paging.total_page) {
      setPagination((p) => ({ ...p, page: p.page + 1 }));
    }
  };

  const handlePrevPage = () => {
    if (pagination.page > 1) {
      setPagination((p) => ({ ...p, page: p.page - 1 }));
    }
  };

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
    const toastId = toast.loading('Menyimpan kontak...');
    try {
      const res = await fetch(`${API_PORT}${url}`, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Gagal menyimpan kontak');
      handleCloseModal();
      fetchUserAndContacts();
      toast.success('Kontak berhasil disimpan!', { id: toastId });
    } catch (error) {
      toast.error(error.message || 'Terjadi kesalahan.', { id: toastId });
    }
  };

  const handleDelete = async () => {
    if (modalType === 'delete' && currentTarget) {
      const toastId = toast.loading('Menghapus kontak...');
      try {
        const res = await fetch(`${API_PORT}/api/contacts/${currentTarget.id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        if (!res.ok) throw new Error('Gagal menghapus kontak');
        handleCloseModal();
        fetchUserAndContacts();
        toast.success('Kontak berhasil dihapus.', { id: toastId });
      } catch (error) {
        toast.error(error.message || 'Terjadi Kesalahan.', { id: toastId });
      }
    }
  };

  const handleLogout = async () => {
    if (confirm('Apakah Anda yakin ingin logout?')) {
      try {
        await fetch(`${API_PORT}/api/user/logout`, { method: 'DELETE', credentials: 'include' });
        router.push('/login');
        toast.success('Anda berhasil logout.');
      } catch (error) {
        toast.error('Logout gagal.');
      }
    }
  };

  const fetchAddresses = async (contactId) => {
    try {
      const res = await fetch(`${API_PORT}/api/contacts/${contactId}/addresses`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Gagal mengambil data alamat');
      const addressData = await res.json();
      setAddresses(addressData.data);
    } catch (error) {
      alert(error.message);
    }
  };

  const handleOpenAddressModal = (contact) => {
    setSelectedContact(contact);
    fetchAddresses(contact.id);
    setIsAddressModalOpen(true);
  };

  const handleCloseAddressModal = () => {
    setIsAddressModalOpen(false);
    setSelectedContact(null);
    setAddresses([]);
    setEditingAddress(null);
    setAddressFormData({ street: '', city: '', province: '', country: '', postal_code: '' });
  };

  const handleAddressFormChange = (e) => {
    setAddressFormData({ ...addressFormData, [e.target.name]: e.target.value });
  };

  const handleAddressFormSubmit = async (e) => {
    e.preventDefault();
    const isEditing = !!editingAddress;
    const url = isEditing
      ? `/api/contacts/${selectedContact.id}/addresses/${editingAddress.id}`
      : `/api/contacts/${selectedContact.id}/addresses`;
    const method = isEditing ? 'PUT' : 'POST';
    const toastId = toast.loading('Menyimpan alamat...');
    try {
      const res = await fetch(`${API_PORT}${url}`, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(addressFormData),
        credentials: 'include',
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        console.error('Server merespons dengan error:', errorData);
        throw new Error('Gagal menyimpan alamat, server merespons dengan error.');
        // throw new Error('Gagal menyimpan alamat');
      }
      setEditingAddress(null);
      setAddressFormData({ street: '', city: '', province: '', country: '', postal_code: '' });
      fetchAddresses(selectedContact.id);
      toast.success('Alamat berhasil disimpan!', { id: toastId });
    } catch (error) {
      toast.error(error.message || 'Terjadi kesalahan.', { id: toastId });
    }
  };

  const handleDeleteAddress = async (addressId) => {
    if (confirm('Apakah Anda yakin ingin menghapus alamat ini?')) {
      const toastId = toast.loading('Menghapus alamat...');
      try {
        const res = await fetch(
          `${API_PORT}/api/contacts/${selectedContact.id}/addresses/${addressId}`,
          { method: 'DELETE', credentials: 'include' },
        );
        if (!res.ok) throw new Error('Gagal menghapus alamat');
        fetchAddresses(selectedContact.id);
        toast.success('Alamat berhasil dihapus.', { id: toastId });
      } catch (error) {
        toast.error(error.message || 'Terjadi kesalahan.', { id: toastId });
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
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

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Kontak</h1>
          <div className="w-full md:w-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 items-center">
            <input
              type="search"
              name="name"
              placeholder="Cari nama..."
              value={filters.name}
              onChange={handleFilterChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="search"
              name="email"
              placeholder="Cari email..."
              value={filters.email}
              onChange={handleFilterChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="search"
              name="phone"
              placeholder="Cari telepon..."
              value={filters.phone}
              onChange={handleFilterChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={() => handleOpenModal('add')}
              className="flex-shrink-0 flex items-center justify-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              <PlusIcon />
              <span>Kontak</span>
            </button>
          </div>
        </div>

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
                  <p className="text-gray-500 mt-1 truncate">{contact.email}</p>
                  <p className="text-gray-700 mt-1">{contact.phone}</p>
                  <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
                    <button
                      onClick={() => handleOpenAddressModal(contact)}
                      className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-blue-50">
                      <AddressIcon />
                    </button>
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
              Tidak ada kontak yang ditemukan.
            </p>
          )}
        </div>

        {paging && paging.total_page > 1 && (
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={handlePrevPage}
              disabled={pagination.page === 1}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
              Previous
            </button>
            <span className="text-sm text-gray-700">
              Halaman {paging.page} dari {paging.total_page}
            </span>
            <button
              onClick={handleNextPage}
              disabled={pagination.page === paging.total_page}
              className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
              Next
            </button>
          </div>
        )}
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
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
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <input
                    type="text"
                    name="last_name"
                    placeholder="Nama Belakang"
                    value={formData.last_name}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Telepon"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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

      {isAddressModalOpen && selectedContact && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Alamat untuk {selectedContact.first_name}</h2>
              <button
                onClick={handleCloseAddressModal}
                className="text-gray-500 hover:text-gray-800 text-3xl leading-none">
                &times;
              </button>
            </div>

            <div className="flex-grow overflow-y-auto pr-2">
              <form onSubmit={handleAddressFormSubmit} className="bg-gray-50 p-4 rounded-lg mb-6">
                <h3 className="text-lg font-semibold mb-2">
                  {editingAddress ? 'Edit Alamat' : 'Tambah Alamat Baru'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="street"
                    placeholder="Jalan"
                    value={addressFormData.street}
                    onChange={handleAddressFormChange}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="Kota"
                    value={addressFormData.city}
                    onChange={handleAddressFormChange}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    name="province"
                    placeholder="Provinsi"
                    value={addressFormData.province}
                    onChange={handleAddressFormChange}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="text"
                    name="country"
                    placeholder="Negara"
                    value={addressFormData.country}
                    onChange={handleAddressFormChange}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                  <input
                    type="text"
                    name="postal_code"
                    placeholder="Kode Pos"
                    value={addressFormData.postal_code}
                    onChange={handleAddressFormChange}
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div className="flex justify-end mt-4 space-x-2">
                  {editingAddress && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAddress(null);
                        setAddressFormData({
                          street: '',
                          city: '',
                          province: '',
                          country: '',
                          postal_code: '',
                        });
                      }}
                      className="px-4 py-2 bg-gray-200 rounded-md text-sm hover:bg-gray-300">
                      Batal Edit
                    </button>
                  )}
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">
                    {editingAddress ? 'Update Alamat' : 'Simpan Alamat'}
                  </button>
                </div>
              </form>

              <h3 className="text-lg font-semibold mb-2 mt-6">Daftar Alamat Tersimpan</h3>
              <div className="space-y-3">
                {addresses.length > 0 ? (
                  addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="border p-3 rounded-md flex justify-between items-start">
                      <div>
                        <p className="font-medium">{addr.street || 'N/A'}</p>
                        <p className="text-sm text-gray-600">
                          {addr.city}, {addr.province}, {addr.postal_code}
                        </p>
                        <p className="text-sm text-gray-600 font-semibold">{addr.country}</p>
                      </div>
                      <div className="flex-shrink-0 flex items-center space-x-1">
                        <button
                          onClick={() => {
                            setEditingAddress(addr);
                            setAddressFormData(addr);
                          }}
                          className="p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-indigo-50">
                          <EditIcon />
                        </button>
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50">
                          <DeleteIcon />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">Belum ada alamat yang tersimpan.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
