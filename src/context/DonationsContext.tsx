import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Donation, FilterState } from '../types';
import { communityDonations } from '../data/mockData';
import { useAuth } from './AuthContext';

interface DonationsContextType {
  myDonations: Donation[];
  allDonations: Donation[];
  filters: FilterState;
  setFilters: (f: FilterState) => void;
  addDonation: (d: Omit<Donation, 'id' | 'createdAt' | 'updatedAt' | 'donorId' | 'donorName' | 'status'>) => void;
  updateDonation: (id: string, d: Partial<Donation>) => void;
  deleteDonation: (id: string) => void;
  getDonationById: (id: string) => Donation | undefined;
  requestedDonations: string[];
  requestDonation: (id: string) => void;
}

const DonationsContext = createContext<DonationsContextType | null>(null);

const defaultFilters: FilterState = {
  search: '',
  type: 'all',
  location: '',
  condition: 'all',
  status: 'all',
};

export const DonationsProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [communityList, setCommunityList] = useState<Donation[]>(communityDonations);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [requestedDonations, setRequestedDonations] = useState<string[]>([]);

  const myDonations = user
    ? communityList.filter(d => d.donorId === user.id)
    : [];

  const allDonations = communityList;

  const addDonation = (data: Omit<Donation, 'id' | 'createdAt' | 'updatedAt' | 'donorId' | 'donorName' | 'status'>) => {
    if (!user) return;

    const newDonation: Donation = {
      ...data,
      id: `don-${Date.now()}`,
      donorId: user.id,
      donorName: `${user.firstName} ${user.lastName}`.trim(),
      status: 'available',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setCommunityList(prev => [newDonation, ...prev]);
  };

  const updateDonation = (id: string, data: Partial<Donation>) => {
    const updated = { ...data, updatedAt: new Date().toISOString() };
    setCommunityList(prev => prev.map(d => d.id === id ? { ...d, ...updated } : d));
  };

  const deleteDonation = (id: string) => {
    setCommunityList(prev => prev.filter(d => d.id !== id));
  };

  const getDonationById = (id: string) => communityList.find(d => d.id === id);

  const requestDonation = (id: string) => {
    setRequestedDonations(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  return (
    <DonationsContext.Provider value={{
      myDonations, allDonations, filters, setFilters,
      addDonation, updateDonation, deleteDonation, getDonationById,
      requestedDonations, requestDonation,
    }}>
      {children}
    </DonationsContext.Provider>
  );
};

export const useDonations = () => {
  const ctx = useContext(DonationsContext);
  if (!ctx) throw new Error('useDonations must be used within DonationsProvider');
  return ctx;
};
