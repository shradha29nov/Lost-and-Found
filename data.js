/**
 * BBD University Lost & Found & Complaint Portal - Data Store
 * Babu Banarasi Das University, Lucknow, Uttar Pradesh
 */

const DEFAULT_BBD_ITEMS = [
  {
    id: 'BBD-LF-101',
    name: 'BBD University Student ID Card',
    type: 'found',
    category: 'ID Cards',
    school: 'School of Engineering',
    location: 'Dr. Akhilesh Das Gupta Central Library (1st Floor)',
    date: '2026-08-19',
    description: 'Found a 3rd Year B.Tech CSE Smart ID Card with blue BBD lanyard and bus pass. Registered under Roll No: 122045... Deposited with Library Front Desk.',
    image: 'https://images.unsplash.com/photo-1589330694653-dad6ef49ca60?w=600&auto=format&fit=crop&q=80',
    contactName: 'Rohan Sharma (Library Asst.)',
    contactEmail: 'library.desk@bbdu.ac.in',
    contactPhone: '+91 522 6196222',
    custody: 'Library Front Desk (Counter 2)',
    status: 'active',
    createdAt: '2026-08-19T10:30:00Z'
  },
  {
    id: 'BBD-LF-102',
    name: 'Casio Scientific Calculator FX-991EX',
    type: 'lost',
    category: 'Electronics',
    school: 'School of Computer Applications',
    location: 'Block C Computer Lab (Room 304)',
    date: '2026-08-19',
    description: 'Lost my black Casio ClassWiz scientific calculator during MCA practical lab. It has a small yellow star sticker on the back sliding cover.',
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
    contactName: 'Aditya Gupta',
    contactEmail: 'aditya.g.mca24@bbdu.ac.in',
    contactPhone: '+91 98765 43210',
    custody: 'With Student',
    status: 'active',
    createdAt: '2026-08-19T11:45:00Z'
  },
  {
    id: 'BBD-LF-103',
    name: 'Black Wildcraft Leather Wallet',
    type: 'found',
    category: 'Accessories',
    school: 'School of Management',
    location: 'Central Canteen & Nescafe Point',
    date: '2026-08-18',
    description: 'Black bi-fold wallet found on a corner table in the central canteen. Contains some cash, a metro smart card, and passport-size photographs. Safe at Proctor office.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
    contactName: 'Sanjay Verma (Canteen Supervisor)',
    contactEmail: 'proctor.office@bbdu.ac.in',
    contactPhone: '+91 522 6196333',
    custody: 'University Chief Proctor Office',
    status: 'active',
    createdAt: '2026-08-18T14:15:00Z'
  },
  {
    id: 'BBD-LF-104',
    name: 'Boat Airdopes 141 (Cyan Blue Case)',
    type: 'lost',
    category: 'Electronics',
    school: 'School of Pharmacy',
    location: 'Pharmacy Block Auditorium Entrance',
    date: '2026-08-18',
    description: 'Cyan blue charging case with left earbud missing. Left it on the amphitheater steps during the guest seminar.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    contactName: 'Ananya Saxena',
    contactEmail: 'ananya.bpharm23@bbdu.ac.in',
    contactPhone: '+91 94150 12345',
    custody: 'With Student',
    status: 'active',
    createdAt: '2026-08-18T16:00:00Z'
  },
  {
    id: 'BBD-LF-105',
    name: 'Wildcraft Heavy-Duty Backpack (Navy Blue)',
    type: 'found',
    category: 'Bags',
    school: 'School of Engineering',
    location: 'Engineering Block A (Ground Floor Lobby)',
    date: '2026-08-17',
    description: 'Found a navy blue backpack containing Engineering Mathematics notebooks and a Milton steel flask. Kept safely at Block A Security Desk.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    contactName: 'Security Gate Officer (Block A)',
    contactEmail: 'security.bbd@bbdu.ac.in',
    contactPhone: '+91 522 6196111',
    custody: 'Block A Security Control Desk',
    status: 'active',
    createdAt: '2026-08-17T09:20:00Z'
  },
  {
    id: 'BBD-LF-106',
    name: 'HP 65W Laptop USB-C Power Adapter',
    type: 'lost',
    category: 'Laptop / Chargers',
    school: 'School of Computer Applications',
    location: 'Dr. Akhilesh Das Gupta Central Library (Reading Room)',
    date: '2026-08-17',
    description: 'Original black HP laptop charger with velcro cable strap and Indian 3-pin plug. Left near power strip at corner desk.',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80',
    contactName: 'Karan Mehra',
    contactEmail: 'karan.bca25@bbdu.ac.in',
    contactPhone: '+91 88001 23456',
    custody: 'With Student',
    status: 'active',
    createdAt: '2026-08-17T18:40:00Z'
  },
  {
    id: 'BBD-LF-107',
    name: 'Hero Honda Bike Key Bunch with BBD Keychain',
    type: 'found',
    category: 'Keys',
    school: 'Other Departments',
    location: 'Student Two-Wheeler Parking Area (Gate 2)',
    date: '2026-08-16',
    description: 'Set of 2 keys with a metallic BBD University emblem keychain and miniature brass bell. Handed to Main Gate 2 security cabin.',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80',
    contactName: 'Main Gate 2 Security In-Charge',
    contactEmail: 'security.gate2@bbdu.ac.in',
    contactPhone: '+91 522 6196000',
    custody: 'Gate 2 Security Office',
    status: 'active',
    createdAt: '2026-08-16T12:00:00Z'
  },
  {
    id: 'BBD-LF-108',
    name: 'Tupperware Insulated Steel Water Bottle (Olive Green)',
    type: 'found',
    category: 'Other',
    school: 'School of Law',
    location: 'Moot Court Hall (Block D)',
    date: '2026-08-16',
    description: 'Olive green 750ml thermal flask with a steel loop cap. Left behind after National Moot Court prep session.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    contactName: 'Law Department Office',
    contactEmail: 'law.office@bbdu.ac.in',
    contactPhone: '+91 522 6196444',
    custody: 'School of Legal Studies Dean Office',
    status: 'active',
    createdAt: '2026-08-16T15:30:00Z'
  }
];

const DEFAULT_BBD_COMPLAINTS = [
  {
    id: 'BBD-CMP-101',
    name: 'Vikas Pandey',
    studentId: 'BBDU2024-ENG-089',
    school: 'School of Engineering',
    category: 'Lost Item Not Found',
    relatedItem: 'Titan Neo Watch (Report #BBD-LF-092)',
    description: 'Lost my watch in the sports complex last Friday. Security guard confirmed finding a watch but refuses to release it without proctor written permission.',
    contactEmail: 'vikas.p@bbdu.ac.in',
    contactPhone: '+91 97920 11223',
    status: 'Under Review',
    step: 2,
    adminRemarks: 'Case assigned to Proctorial Board. Verification in progress with Sports In-charge.',
    submittedDate: '2026-08-18'
  },
  {
    id: 'BBD-CMP-102',
    name: 'Megha Srivastava',
    studentId: 'BBDU2023-MGT-114',
    school: 'School of Management',
    category: 'Suspicious Claim',
    relatedItem: 'Dell Inspiron Laptop Charger',
    description: 'Someone tried to claim my reported found charger by giving false serial details. Requested admin verification.',
    contactEmail: 'megha.s@bbdu.ac.in',
    contactPhone: '+91 98890 55443',
    status: 'Resolved',
    step: 3,
    adminRemarks: 'Verified legitimate owner via student ERP matching laptop serial tag. Handover completed safely.',
    submittedDate: '2026-08-17'
  }
];

const DataStore = {
  ITEM_KEY: 'bbd_lost_found_items_v2',
  COMPLAINT_KEY: 'bbd_complaints_v2',

  getItems() {
    try {
      const stored = localStorage.getItem(this.ITEM_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error reading items from localStorage', e);
    }
    this.saveItems(DEFAULT_BBD_ITEMS);
    return DEFAULT_BBD_ITEMS;
  },

  saveItems(items) {
    try {
      localStorage.setItem(this.ITEM_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Error writing items to localStorage', e);
    }
  },

  addItem(itemData) {
    const items = this.getItems();
    const newItem = {
      id: `BBD-LF-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: 'active',
      ...itemData
    };
    items.unshift(newItem);
    this.saveItems(items);
    return newItem;
  },

  getItemById(id) {
    const items = this.getItems();
    return items.find(item => item.id === id);
  },

  updateItem(id, updates) {
    const items = this.getItems();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates };
      this.saveItems(items);
      return items[index];
    }
    return null;
  },

  getComplaints() {
    try {
      const stored = localStorage.getItem(this.COMPLAINT_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error reading complaints', e);
    }
    this.saveComplaints(DEFAULT_BBD_COMPLAINTS);
    return DEFAULT_BBD_COMPLAINTS;
  },

  saveComplaints(complaints) {
    try {
      localStorage.setItem(this.COMPLAINT_KEY, JSON.stringify(complaints));
    } catch (e) {
      console.error('Error saving complaints', e);
    }
  },

  addComplaint(data) {
    const complaints = this.getComplaints();
    const newComplaint = {
      id: `BBD-CMP-${Math.floor(100 + Math.random() * 900)}`,
      submittedDate: new Date().toISOString().split('T')[0],
      status: 'Submitted',
      step: 1,
      adminRemarks: 'Complaint received and forwarded to BBD Student Support & Security Desk.',
      ...data
    };
    complaints.unshift(newComplaint);
    this.saveComplaints(complaints);
    return newComplaint;
  },

  getComplaintById(id) {
    const complaints = this.getComplaints();
    return complaints.find(c => c.id.toUpperCase() === id.toUpperCase());
  },

  resetToDefault() {
    this.saveItems(DEFAULT_BBD_ITEMS);
    this.saveComplaints(DEFAULT_BBD_COMPLAINTS);
  }
};
