export interface Equipment {
  id: string;
  name: string;
  category: string;
  cropType: string[];
  pricePerDay: number;
  pricePerHour: number;
  location: string;
  district: string;
  state: string;
  availability: boolean;
  imageUrl: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  description: string;
  specifications: {
    power?: string;
    capacity?: string;
    fuelType?: string;
    workingWidth?: string;
    [key: string]: string | undefined;
  };
  suitableFor: string[];
  rating: number;
  totalBookings: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'farmer' | 'owner';
  phone: string;
  location: string;
  district: string;
  state: string;
}

export interface Booking {
  id: string;
  farmerId: string;
  farmerName: string;
  equipmentId: string;
  equipmentName: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export const equipmentCatalog: Equipment[] = [
  {
    id: "eq001",
    name: "John Deere 5050D Tractor",
    category: "Tractor",
    cropType: ["Wheat", "Rice", "Corn", "Sugarcane", "Cotton"],
    pricePerDay: 2500,
    pricePerHour: 350,
    location: "Bangalore Rural",
    district: "Bangalore",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1763101005003-3690b15960d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFjdG9yJTIwZmFybSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzE5NTk0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner001",
    ownerName: "Ramesh Kumar",
    ownerPhone: "+91 98765 43210",
    description: "High-performance 50 HP tractor suitable for all types of farming operations. Well-maintained with regular servicing.",
    specifications: {
      power: "50 HP",
      fuelType: "Diesel",
      gearbox: "8 Forward + 4 Reverse",
      liftingCapacity: "1600 kg"
    },
    suitableFor: ["Ploughing", "Tilling", "Transportation", "Rotavating"],
    rating: 4.8,
    totalBookings: 156
  },
  {
    id: "eq002",
    name: "Mahindra 575 DI Tractor",
    category: "Tractor",
    cropType: ["Rice", "Wheat", "Vegetables", "Cotton"],
    pricePerDay: 2200,
    pricePerHour: 300,
    location: "Mysore",
    district: "Mysore",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1603543922357-d138ed67094a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbG91Z2glMjBwbG93JTIwdHJhY3RvcnxlbnwxfHx8fDE3NzIwMDk5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner002",
    ownerName: "Suresh Patil",
    ownerPhone: "+91 98760 12345",
    description: "Reliable 47 HP tractor perfect for medium-scale farming. Fuel-efficient and easy to operate.",
    specifications: {
      power: "47 HP",
      fuelType: "Diesel",
      gearbox: "8 Forward + 2 Reverse",
      liftingCapacity: "1500 kg"
    },
    suitableFor: ["Ploughing", "Harrowing", "Seed Drilling", "Spraying"],
    rating: 4.6,
    totalBookings: 142
  },
  {
    id: "eq003",
    name: "Combine Harvester",
    category: "Harvester",
    cropType: ["Wheat", "Rice", "Barley", "Corn"],
    pricePerDay: 8500,
    pricePerHour: 1200,
    location: "Hassan",
    district: "Hassan",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1689150396762-65ed008390cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21iaW5lJTIwaGFydmVzdGVyJTIwYWdyaWN1bHR1cmFsfGVufDF8fHx8MTc3MTk0NDg4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner003",
    ownerName: "Prakash Gowda",
    ownerPhone: "+91 98761 23456",
    description: "Modern self-propelled combine harvester with advanced threshing system. Ideal for large-scale harvesting operations.",
    specifications: {
      workingWidth: "3.5 meters",
      power: "120 HP",
      fuelType: "Diesel",
      grainTankCapacity: "4500 kg"
    },
    suitableFor: ["Wheat Harvesting", "Rice Harvesting", "Grain Threshing"],
    rating: 4.9,
    totalBookings: 98
  },
  {
    id: "eq004",
    name: "Rotavator/Rotary Tiller",
    category: "Tiller",
    cropType: ["Vegetables", "Rice", "Wheat", "Cotton"],
    pricePerDay: 1800,
    pricePerHour: 250,
    location: "Tumkur",
    district: "Tumkur",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1762291347492-c15634c64f9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0aXZhdG9yJTIwZmFybSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIwMDk5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner004",
    ownerName: "Manjunath Reddy",
    ownerPhone: "+91 98762 34567",
    description: "Heavy-duty rotavator for soil preparation. Creates perfect seedbed with single pass.",
    specifications: {
      workingWidth: "2.1 meters",
      power: "35-50 HP required",
      bladeType: "L-shaped blades",
      depth: "Up to 20 cm"
    },
    suitableFor: ["Land Preparation", "Soil Mixing", "Seedbed Making"],
    rating: 4.7,
    totalBookings: 187
  },
  {
    id: "eq005",
    name: "Seed Drill Machine",
    category: "Planter",
    cropType: ["Wheat", "Soybean", "Corn", "Mustard"],
    pricePerDay: 1500,
    pricePerHour: 200,
    location: "Mandya",
    district: "Mandya",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1680879961212-386050e2a7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWVkJTIwZHJpbGwlMjBwbGFudGVyfGVufDF8fHx8MTc3MjAwOTk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner005",
    ownerName: "Krishna Murthy",
    ownerPhone: "+91 98763 45678",
    description: "Multi-crop seed drill with fertilizer attachment. Ensures uniform seed distribution and optimal spacing.",
    specifications: {
      workingWidth: "1.8 meters",
      rows: "9 rows",
      seedBoxCapacity: "35 kg",
      fertilizerBoxCapacity: "45 kg"
    },
    suitableFor: ["Wheat Sowing", "Corn Planting", "Soybean Seeding"],
    rating: 4.5,
    totalBookings: 134
  },
  {
    id: "eq006",
    name: "Irrigation Sprinkler System",
    category: "Irrigation",
    cropType: ["Vegetables", "Fruits", "Flowers", "Wheat", "Cotton"],
    pricePerDay: 1200,
    pricePerHour: 150,
    location: "Kolar",
    district: "Kolar",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1743742566136-d5e99d252e9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcnJpZ2F0aW9uJTIwc3ByaW5rbGVyJTIwc3lzdGVtfGVufDF8fHx8MTc3MTkxMjA4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner006",
    ownerName: "Venkatesh Naik",
    ownerPhone: "+91 98764 56789",
    description: "Portable sprinkler irrigation system covering up to 5 acres. Water-efficient and easy to set up.",
    specifications: {
      coverage: "5 acres",
      pumpPower: "5 HP",
      pipeLength: "500 meters",
      sprinklerType: "Rain Gun"
    },
    suitableFor: ["Field Irrigation", "Vegetable Farming", "Orchard Watering"],
    rating: 4.8,
    totalBookings: 162
  },
  {
    id: "eq007",
    name: "Rice Transplanter",
    category: "Planter",
    cropType: ["Rice"],
    pricePerDay: 3500,
    pricePerHour: 500,
    location: "Shimoga",
    district: "Shimoga",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1761453403990-e0a936ec9f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWNlJTIwdHJhbnNwbGFudGVyJTIwbWFjaGluZXxlbnwxfHx8fDE3NzIwMDk5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner007",
    ownerName: "Nagaraj Hegde",
    ownerPhone: "+91 98765 67890",
    description: "Automatic rice transplanter reducing labor cost by 90%. Transplants 6 rows simultaneously with perfect spacing.",
    specifications: {
      rows: "6 rows",
      workingWidth: "1.8 meters",
      plantingDepth: "2-4 cm",
      efficiency: "0.5 acre/hour"
    },
    suitableFor: ["Rice Transplanting", "Paddy Farming"],
    rating: 4.9,
    totalBookings: 89
  },
  {
    id: "eq008",
    name: "Agricultural Sprayer",
    category: "Sprayer",
    cropType: ["Cotton", "Vegetables", "Fruits", "Sugarcane", "Wheat"],
    pricePerDay: 1000,
    pricePerHour: 140,
    location: "Chitradurga",
    district: "Chitradurga",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1755931359594-852c73c6609c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBzcHJheWVyJTIwbWFjaGluZXxlbnwxfHx8fDE3NzIwMDk5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner008",
    ownerName: "Basavaraj Patil",
    ownerPhone: "+91 98766 78901",
    description: "Tractor-mounted boom sprayer with adjustable nozzles. Uniform pesticide/fertilizer application with minimal wastage.",
    specifications: {
      tankCapacity: "400 liters",
      boomWidth: "8 meters",
      pumpType: "Piston pump",
      pressure: "Up to 30 bar"
    },
    suitableFor: ["Pesticide Spraying", "Fertilizer Application", "Herbicide Spraying"],
    rating: 4.6,
    totalBookings: 203
  },
  {
    id: "eq009",
    name: "Round Hay Baler",
    category: "Baler",
    cropType: ["Fodder", "Wheat Straw", "Rice Straw"],
    pricePerDay: 2800,
    pricePerHour: 400,
    location: "Belgaum",
    district: "Belgaum",
    state: "Karnataka",
    availability: false,
    imageUrl: "https://images.unsplash.com/photo-1759967565255-bedc27940ee2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxlciUyMGhheSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzIwMDk5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner009",
    ownerName: "Shankar Desai",
    ownerPhone: "+91 98767 89012",
    description: "Round baler for making compact hay bales. Perfect for fodder storage and transportation.",
    specifications: {
      baleSize: "120 cm diameter",
      baleWeight: "250-300 kg",
      power: "40-60 HP required",
      pickupWidth: "1.5 meters"
    },
    suitableFor: ["Hay Baling", "Straw Collection", "Fodder Making"],
    rating: 4.4,
    totalBookings: 76
  },
  {
    id: "eq010",
    name: "Moldboard Plough",
    category: "Plough",
    cropType: ["Rice", "Wheat", "Sugarcane", "Cotton", "Vegetables"],
    pricePerDay: 1100,
    pricePerHour: 150,
    location: "Raichur",
    district: "Raichur",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1763101005003-3690b15960d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFjdG9yJTIwZmFybSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzE5NTk0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner010",
    ownerName: "Rajesh Rathod",
    ownerPhone: "+91 98768 90123",
    description: "3-furrow reversible moldboard plough. Excellent for primary tillage and soil turning.",
    specifications: {
      furrows: "3",
      workingWidth: "90 cm",
      depth: "Up to 30 cm",
      power: "50-65 HP required"
    },
    suitableFor: ["Primary Tillage", "Soil Turning", "Weed Burial"],
    rating: 4.7,
    totalBookings: 145
  },
  {
    id: "eq011",
    name: "Fertilizer Spreader",
    category: "Spreader",
    cropType: ["Wheat", "Rice", "Corn", "Cotton", "Vegetables"],
    pricePerDay: 900,
    pricePerHour: 120,
    location: "Davangere",
    district: "Davangere",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1758608951483-0cbeef303869?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXJ0aWxpemVyJTIwc3ByZWFkZXIlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzcyMDA5OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner011",
    ownerName: "Mahesh Angadi",
    ownerPhone: "+91 98769 01234",
    description: "Broadcast fertilizer spreader with adjustable spreading width. Ensures even distribution of fertilizers and seeds.",
    specifications: {
      capacity: "250 kg",
      spreadingWidth: "8-12 meters",
      discType: "Stainless steel",
      power: "25-40 HP required"
    },
    suitableFor: ["Fertilizer Broadcasting", "Seed Distribution", "Lime Spreading"],
    rating: 4.5,
    totalBookings: 118
  },
  {
    id: "eq012",
    name: "Mini Tractor 25 HP",
    category: "Tractor",
    cropType: ["Vegetables", "Fruits", "Flowers"],
    pricePerDay: 1500,
    pricePerHour: 200,
    location: "Bangalore Urban",
    district: "Bangalore",
    state: "Karnataka",
    availability: true,
    imageUrl: "https://images.unsplash.com/photo-1603543922357-d138ed67094a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbG91Z2glMjBwbG93JTIwdHJhY3RvcnxlbnwxfHx8fDE3NzIwMDk5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ownerId: "owner012",
    ownerName: "Vijay Kumar",
    ownerPhone: "+91 98770 12345",
    description: "Compact mini tractor perfect for small farms and vegetable cultivation. Easy to maneuver in tight spaces.",
    specifications: {
      power: "25 HP",
      fuelType: "Diesel",
      gearbox: "6 Forward + 2 Reverse",
      wheelbase: "Compact design"
    },
    suitableFor: ["Small Farm Operations", "Vegetable Farming", "Orchard Work"],
    rating: 4.6,
    totalBookings: 92
  }
];

export const mockBookings: Booking[] = [
  {
    id: "book001",
    farmerId: "farmer001",
    farmerName: "Ravi Shankar",
    equipmentId: "eq001",
    equipmentName: "John Deere 5050D Tractor",
    startDate: "2026-03-01",
    endDate: "2026-03-03",
    totalDays: 3,
    totalPrice: 7500,
    status: "confirmed",
    createdAt: "2026-02-20"
  },
  {
    id: "book002",
    farmerId: "farmer001",
    farmerName: "Ravi Shankar",
    equipmentId: "eq004",
    equipmentName: "Rotavator/Rotary Tiller",
    startDate: "2026-02-28",
    endDate: "2026-03-01",
    totalDays: 2,
    totalPrice: 3600,
    status: "completed",
    createdAt: "2026-02-15"
  }
];

export const categories = [
  "All Equipment",
  "Tractor",
  "Harvester",
  "Tiller",
  "Planter",
  "Irrigation",
  "Sprayer",
  "Baler",
  "Plough",
  "Spreader"
];

export const cropTypes = [
  "All Crops",
  "Wheat",
  "Rice",
  "Corn",
  "Cotton",
  "Sugarcane",
  "Vegetables",
  "Fruits",
  "Soybean",
  "Fodder"
];

export const states = ["Karnataka", "Tamil Nadu", "Maharashtra", "Andhra Pradesh", "Kerala"];
