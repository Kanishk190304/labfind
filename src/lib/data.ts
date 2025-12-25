export interface Lab {
  id: string;
  name: string;
  location: string;
  distance: number; // in km
  rating: number;
  accreditation: string[];
  tests: string[];
  methods: string[];
  address: string;
  phone: string;
  email: string;
  website: string;
  workingHours: string;
  imageUrl?: string;
}

export interface Test {
  id: string;
  name: string;
  category: string;
  methods: string[];
  description: string;
}

export const mockLabs: Lab[] = [
  {
    id: "1",
    name: "Precision Testing Labs",
    location: "Mumbai, Maharashtra",
    distance: 2.5,
    rating: 4.8,
    accreditation: ["NABL", "ISO 17025"],
    tests: ["Electrical Safety", "EMC Testing", "Environmental Testing"],
    methods: ["IEC 61010", "IEC 60601", "IEC 61000"],
    address: "123 Industrial Area, Andheri East, Mumbai - 400069",
    phone: "+91-22-1234-5678",
    email: "info@precisionlabs.com",
    website: "www.precisionlabs.com",
    workingHours: "Mon-Fri: 9:00 AM - 6:00 PM",
    imageUrl: "/images/lab1.jpg"
  },
  {
    id: "2",
    name: "Advanced Electronics Testing Center",
    location: "Bangalore, Karnataka",
    distance: 5.2,
    rating: 4.6,
    accreditation: ["NABL", "ISO 17025", "BIS"],
    tests: ["Component Testing", "PCB Testing", "RF Testing"],
    methods: ["IPC-A-610", "JEDEC", "MIL-STD-883"],
    address: "456 Electronics City, Phase 2, Bangalore - 560100",
    phone: "+91-80-2345-6789",
    email: "contact@aetc.com",
    website: "www.aetc.com",
    workingHours: "Mon-Sat: 8:00 AM - 7:00 PM",
    imageUrl: "/images/lab2.jpg"
  },
  {
    id: "3",
    name: "Reliance Testing Services",
    location: "Delhi, NCR",
    distance: 8.1,
    rating: 4.7,
    accreditation: ["NABL", "ISO 17025", "NABL"],
    tests: ["Power Quality", "Harmonic Analysis", "Insulation Testing"],
    methods: ["IEC 61000-4", "IEEE 519", "IEC 60034"],
    address: "789 Industrial Complex, Sector 63, Noida - 201301",
    phone: "+91-120-3456-7890",
    email: "services@reliance-testing.com",
    website: "www.reliance-testing.com",
    workingHours: "Mon-Fri: 9:00 AM - 5:00 PM",
    imageUrl: "/images/lab3.jpg"
  },
  {
    id: "4",
    name: "TechCorp Testing Solutions",
    location: "Pune, Maharashtra",
    distance: 12.3,
    rating: 4.5,
    accreditation: ["NABL", "ISO 17025"],
    tests: ["Automotive Electronics", "Telecom Testing", "IoT Testing"],
    methods: ["ISO 26262", "3GPP", "IEEE 802.11"],
    address: "321 IT Park, Hinjewadi, Pune - 411057",
    phone: "+91-20-4567-8901",
    email: "info@techcorp-testing.com",
    website: "www.techcorp-testing.com",
    workingHours: "Mon-Sat: 8:30 AM - 6:30 PM",
    imageUrl: "/images/lab4.jpg"
  },
  {
    id: "5",
    name: "Global Standards Laboratory",
    location: "Chennai, Tamil Nadu",
    distance: 15.7,
    rating: 4.9,
    accreditation: ["NABL", "ISO 17025", "A2LA"],
    tests: ["Calibration Services", "Metrology", "Material Testing"],
    methods: ["ISO 9001", "ISO 14001", "OHSAS 18001"],
    address: "654 Industrial Estate, Ambattur, Chennai - 600058",
    phone: "+91-44-5678-9012",
    email: "lab@globalstandards.com",
    website: "www.globalstandards.com",
    workingHours: "Mon-Fri: 8:00 AM - 5:00 PM",
    imageUrl: "/images/lab5.jpg"
  }
];

export const mockTests: Test[] = [
  {
    id: "1",
    name: "Electrical Safety Testing",
    category: "Safety",
    methods: ["IEC 61010", "IEC 60601", "IEC 60950"],
    description: "Comprehensive electrical safety testing for electronic equipment and medical devices."
  },
  {
    id: "2",
    name: "EMC Testing",
    category: "Electromagnetic Compatibility",
    methods: ["IEC 61000-4", "CISPR 11", "CISPR 22"],
    description: "Electromagnetic compatibility testing including emissions and immunity testing."
  },
  {
    id: "3",
    name: "Environmental Testing",
    category: "Environmental",
    methods: ["IEC 60068", "MIL-STD-810", "ISO 16750"],
    description: "Environmental stress testing including temperature, humidity, and vibration testing."
  },
  {
    id: "4",
    name: "Component Testing",
    category: "Components",
    methods: ["JEDEC", "MIL-STD-883", "IPC-A-610"],
    description: "Testing of electronic components including semiconductors and passive components."
  },
  {
    id: "5",
    name: "PCB Testing",
    category: "PCB",
    methods: ["IPC-A-610", "IPC-6012", "IPC-7351"],
    description: "Printed circuit board testing including electrical and mechanical testing."
  },
  {
    id: "6",
    name: "RF Testing",
    category: "RF/Microwave",
    methods: ["3GPP", "ETSI", "FCC Part 15"],
    description: "Radio frequency and microwave testing for wireless devices and antennas."
  },
  {
    id: "7",
    name: "Power Quality Testing",
    category: "Power",
    methods: ["IEEE 519", "IEC 61000-4", "EN 50160"],
    description: "Power quality analysis including harmonics, flicker, and voltage variations."
  },
  {
    id: "8",
    name: "Automotive Electronics",
    category: "Automotive",
    methods: ["ISO 26262", "ISO 16750", "AEC-Q100"],
    description: "Automotive electronic component testing for reliability and safety."
  },
  {
    id: "9",
    name: "Telecom Testing",
    category: "Telecommunications",
    methods: ["3GPP", "ETSI", "ITU-T"],
    description: "Telecommunications equipment testing for compliance with international standards."
  },
  {
    id: "10",
    name: "IoT Testing",
    category: "IoT",
    methods: ["IEEE 802.11", "Bluetooth SIG", "Zigbee"],
    description: "Internet of Things device testing including connectivity and interoperability."
  }
];

export const testCategories = [
  "All",
  "Safety",
  "Electromagnetic Compatibility",
  "Environmental",
  "Components",
  "PCB",
  "RF/Microwave",
  "Power",
  "Automotive",
  "Telecommunications",
  "IoT"
];
