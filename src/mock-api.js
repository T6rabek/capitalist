let mockAllStartups = [
  {
    id: 'startup_01',
    name: 'FinTech Innovators',
    founder: 'John Doe',
    status: 'Approved',
    industry: 'FinTech',
    stage: 'Seed',
    description:
      'Revolutionizing cross-border payments with blockchain technology...',
    founderContact: 'john.doe@fintechinnovators.com',
    pitchDeckUrl: '/mock-files/fintech_deck.pdf',
    financialsUrl: '/mock-files/fintech_financials.xlsx',
    isBookmarked: false,
  },
  {
    id: 'startup_02',
    name: 'HealthAI',
    founder: 'Jane Smith',
    status: 'Approved',
    industry: 'HealthTech',
    stage: 'Series A',
    description: 'AI-powered diagnostics for early disease detection...',
    founderContact: 'jane.smith@healthai.io',
    pitchDeckUrl: '/mock-files/healthai_deck.pdf',
    financialsUrl: '/mock-files/healthai_financials.xlsx',
    isBookmarked: true,
  },
  {
    id: 'founder_req_01',
    name: 'Eco-Prints',
    founder: 'Alice Johnson',
    status: 'Pending',
    industry: 'GreenTech',
    stage: 'Pre-Seed',
    description:
      'Sustainable 3D printing filaments made from recycled plastics...',
    founderContact: 'alice.j@ecoprints.co',
    pitchDeckUrl: null,
    financialsUrl: null,
    isBookmarked: false,
  },
  {
    id: 'startup_03',
    name: 'SaaSify',
    founder: 'Mike Lee',
    status: 'Approved',
    industry: 'SaaS',
    stage: 'Seed',
    description:
      'All-in-one platform for managing small business subscriptions.',
    founderContact: 'mike.lee@saasify.co',
    pitchDeckUrl: '/mock-files/saasify_deck.pdf',
    financialsUrl: '/mock-files/saasify_financials.xlsx',
    isBookmarked: false,
  },
];

let mockFounderProfile = {
  startupId: 'startup_05',
  startupName: 'ConnectSphere',
  startupInfo:
    'A decentralized social media platform that gives users control over their data and privacy.',
  approvalStatus: 'Pending',
  pitchDeckUrl: null,
  financialsUrl: null,
  views: [
    { investorName: 'Carol Davis', viewedAt: '2025-08-03T10:00:00Z' },
    { investorName: 'Michael Brown', viewedAt: '2025-08-02T15:30:00Z' },
  ],
};

const mockPendingRequests = {
  founders: [
    { id: 'founder_req_01', name: 'Alice Johnson', startupName: 'Eco-Prints' },
    {
      id: 'founder_req_02',
      name: 'Bob Williams',
      startupName: 'NextGen Robotics',
    },
  ],
  investors: [
    { id: 'investor_req_01', name: 'Carol Davis', interests: 'AI, SaaS' },
  ],
};

export const getApprovedStartups = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockAllStartups.filter(s => s.status === 'Approved'));
    }, 1200);
  });
};

export const getFounderProfile = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockFounderProfile);
    }, 800);
  });
};

export const updateFounderProfile = updatedData => {
  return new Promise(resolve => {
    setTimeout(() => {
      mockFounderProfile = { ...mockFounderProfile, ...updatedData };
      resolve(mockFounderProfile);
    }, 1000);
  });
};

export const uploadDocument = (file, docType) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newUrl = `/mock-files/${docType}_${file.name}`;
      if (docType === 'pitchDeck') {
        mockFounderProfile.pitchDeckUrl = newUrl;
      } else if (docType === 'financials') {
        mockFounderProfile.financialsUrl = newUrl;
      }
      resolve(mockFounderProfile);
    }, 1500);
  });
};

export const getPendingRequests = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockPendingRequests);
    }, 1000);
  });
};

export const getAllStartups = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockAllStartups);
    }, 900);
  });
};

export const getStartupDetails = id => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const startup = mockAllStartups.find(s => s.id === id);
      if (startup) {
        resolve(startup);
      } else {
        reject(new Error('Startup not found'));
      }
    }, 500);
  });
};

export const toggleBookmark = startupId => {
  return new Promise(resolve => {
    setTimeout(() => {
      const startup = mockAllStartups.find(s => s.id === startupId);
      if (startup) {
        startup.isBookmarked = !startup.isBookmarked;
      }
      resolve(startup);
    }, 300);
  });
};
