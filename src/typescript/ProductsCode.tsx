export  interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  price: number;
  oldPrice?: number;
  description: string;
  images: string[];
  rating: number;
  reviews: number;
  stock: number;
  isFeatured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  colors: string[];
  specifications: Record<string, string>;
}


export  const products: Product[] = [
  {
    id: 1,
    name: "AirPods Pro 2nd Generation",
    category: "AirPods",
    brand: "Apple",
    price: 8500,
    oldPrice: 10000,
    description: "Premium wireless earbuds with active noise cancellation and immersive sound.",
    images: [
      "/images/products/airpods/airpod1/img1.png",
      "/images/products/airpods/airpod1/img2.avif"
    ],
    rating: 4.8,
    reviews: 125,
    stock: 15,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["White"],
    specifications: {
      connectivity: "Bluetooth",
      noiseCancellation: "Active Noise Cancellation",
      charging: "Wireless Charging",
      compatibility: "iOS and Android"
    }
  },
  {
    id: 2,
    name: "AirPods 3rd Generation",
    category: "AirPods",
    brand: "Apple",
    price: 6500,
    oldPrice: 7500,
    description: "Lightweight wireless earbuds offering clear audio and comfortable everyday listening.",
    images: [
      "/images/products/airpods/airpod2/img1.avif",
      "/images/products/airpods/airpod2/img2.avif",
      "/images/products/airpods/airpod2/img3.avif",
      "/images/products/airpods/airpod2/img4.avif"
    ],
    rating: 4.6,
    reviews: 89,
    stock: 20,
    isFeatured: true,
    isNew: false,
    isBestSeller: false,
    colors: ["White"],
    specifications: {
      connectivity: "Bluetooth",
      audio: "Spatial Audio",
      charging: "Lightning Charging Case",
      compatibility: "iOS and Android"
    }
  },
  {
    id: 3,
    name: "AirPods 4th Generation",
    category: "AirPods",
    brand: "Apple",
    price: 7500,
    oldPrice: 8500,
    description: "Modern wireless earbuds with a refined fit, rich sound and convenient connectivity.",
    images: [
      "/images/products/airpods/airpod3/img1.webp",
      "/images/products/airpods/airpod3/img2.jpg",
      "/images/products/airpods/airpod3/img3.avif"
    ],
    rating: 4.7,
    reviews: 76,
    stock: 12,
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    colors: ["White"],
    specifications: {
      connectivity: "Bluetooth",
      audio: "Spatial Audio",
      charging: "USB-C",
      compatibility: "iOS and Android"
    }
  },
  {
    id: 4,
    name: "Premium Wireless AirPods",
    category: "AirPods",
    brand: "Generic",
    price: 3500,
    oldPrice: 4500,
    description: "Affordable wireless earbuds with a compact charging case and convenient touch controls.",
    images: [
      "/images/products/airpods/airpod4/img1.avif",
      "/images/products/airpods/airpod4/img2.avif",
      "/images/products/airpods/airpod4/img3.avif"
    ],
    rating: 4.4,
    reviews: 52,
    stock: 18,
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    colors: ["White", "Black"],
    specifications: {
      connectivity: "Bluetooth",
      controls: "Touch Controls",
      charging: "USB Charging Case",
      compatibility: "iOS and Android"
    }
  },

  {
    id: 5,
    name: "Sony Wireless Headphones",
    category: "Audio",
    brand: "Sony",
    price: 7500,
    oldPrice: 8500,
    description: "Premium wireless headphones delivering powerful bass, clear sound and comfortable all-day listening.",
    images: [
      "/images/products/audio/audio1/img1.jpg",
      "/images/products/audio/audio1/img2.jpg",
      "/images/products/audio/audio1/img3.jpg",
      "/images/products/audio/audio1/img4.jpg"
    ],
    rating: 4.8,
    reviews: 95,
    stock: 15,
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    colors: ["Black"],
    specifications: {
      connectivity: "Bluetooth",
      battery: "Up to 30 hours",
      microphone: "Built-in Microphone",
      compatibility: "iOS and Android"
    }
  },
  {
    id: 6,
    name: "JBL Premium Headphones",
    category: "Audio",
    brand: "JBL",
    price: 6500,
    oldPrice: 7500,
    description: "Enjoy immersive audio, deep bass and a comfortable design with these wireless headphones.",
    images: [
      "/images/products/audio/audio2/img1.jpg",
      "/images/products/audio/audio2/img2.jpg",
      "/images/products/audio/audio2/img3.jpg"
    ],
    rating: 4.7,
    reviews: 82,
    stock: 20,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["Black", "Blue"],
    specifications: {
      connectivity: "Bluetooth",
      battery: "Up to 25 hours",
      microphone: "Built-in Microphone",
      compatibility: "iOS and Android"
    }
  },
  {
    id: 7,
    name: "Premium Wireless Headphones",
    category: "Audio",
    brand: "Generic",
    price: 4500,
    oldPrice: 5500,
    description: "Stylish wireless headphones with balanced sound, soft ear cushions and convenient controls.",
    images: [
      "/images/products/audio/audio3/img1.jpg",
      "/images/products/audio/audio3/img2.jpg",
      "/images/products/audio/audio3/img3.jpg"
    ],
    rating: 4.5,
    reviews: 58,
    stock: 12,
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    colors: ["Black", "White"],
    specifications: {
      connectivity: "Bluetooth",
      battery: "Up to 20 hours",
      controls: "On-ear Controls",
      compatibility: "iOS and Android"
    }
  },

  {
    id: 8,
    name: "USB-C Fast Charging Cable",
    category: "Cables",
    brand: "Anker",
    price: 1200,
    oldPrice: 1500,
    description: "Durable USB-C cable designed for fast charging and reliable everyday connectivity.",
    images: [
      "/images/products/cables/cable1/img1.jpg",
      "/images/products/cables/cable1/img2.jpg",
      "/images/products/cables/cable1/img3.jpg"
    ],
    rating: 4.7,
    reviews: 65,
    stock: 30,
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    colors: ["Black", "White"],
    specifications: {
      connector: "USB-C to USB-C",
      chargingSpeed: "Fast Charging",
      material: "Durable Flexible Cable",
      compatibility: "USB-C Devices"
    }
  },
  {
    id: 9,
    name: "Lightning Charging Cable",
    category: "Cables",
    brand: "Apple",
    price: 1000,
    oldPrice: 1300,
    description: "Convenient Lightning cable for charging and connecting compatible Apple devices.",
    images: [
      "/images/products/cables/cable2/img1.jpg",
      "/images/products/cables/cable2/img2.jpg",
      "/images/products/cables/cable2/img3.jpg"
    ],
    rating: 4.6,
    reviews: 48,
    stock: 25,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["White"],
    specifications: {
      connector: "USB-A to Lightning",
      chargingSpeed: "Standard Charging",
      material: "Flexible Cable",
      compatibility: "Lightning Devices"
    }
  },
  {
    id: 10,
    name: "100W Fast Charging Cable",
    category: "Cables",
    brand: "Baseus",
    price: 1800,
    oldPrice: 2200,
    description: "High-power charging cable designed for compatible smartphones, tablets and laptops.",
    images: [
      "/images/products/cables/cable3/img1.jpg",
      "/images/products/cables/cable3/img2.jpg",
      "/images/products/cables/cable3/img3.jpg"
    ],
    rating: 4.8,
    reviews: 92,
    stock: 18,
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    colors: ["Black"],
    specifications: {
      connector: "USB-C to USB-C",
      chargingSpeed: "Up to 100W",
      material: "Braided Cable",
      compatibility: "Compatible USB-C Devices"
    }
  },
  {
    id: 11,
    name: "3-in-1 Charging Cable",
    category: "Cables",
    brand: "Generic",
    price: 900,
    oldPrice: 1200,
    description: "Versatile multi-connector charging cable for convenient charging of different devices.",
    images: [
      "/images/products/cables/cable4/img1.jpg"
    ],
    rating: 4.4,
    reviews: 35,
    stock: 22,
    isFeatured: false,
    isNew: false,
    isBestSeller: false,
    colors: ["Black"],
    specifications: {
      connectors: "USB-C, Lightning, Micro USB",
      chargingSpeed: "Standard Charging",
      material: "Flexible Cable",
      compatibility: "Multiple Devices"
    }
  },

  {
    id: 12,
    name: "Magnetic Car Phone Holder",
    category: "Car Accessories",
    brand: "Baseus",
    price: 1800,
    oldPrice: 2200,
    description: "Secure magnetic phone holder for convenient hands-free navigation and driving.",
    images: [
      "/images/products/caraccessories/car1/img1.jpg",
      "/images/products/caraccessories/car1/img2.jpg",
      "/images/products/caraccessories/car1/img3.jpg"
    ],
    rating: 4.7,
    reviews: 65,
    stock: 20,
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    colors: ["Black"],
    specifications: {
      mounting: "Dashboard Mount",
      holderType: "Magnetic",
      rotation: "360 Degrees",
      compatibility: "Most Smartphones"
    }
  },
  {
    id: 13,
    name: "Wireless Car Charger",
    category: "Car Accessories",
    brand: "Anker",
    price: 3500,
    oldPrice: 4200,
    description: "Convenient wireless car charging solution for compatible smartphones while driving.",
    images: [
      "/images/products/caraccessories/car2/img1.jpg",
      "/images/products/caraccessories/car2/img2.jpg",
      "/images/products/caraccessories/car2/img3.jpg"
    ],
    rating: 4.8,
    reviews: 82,
    stock: 15,
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    colors: ["Black"],
    specifications: {
      charging: "Wireless Charging",
      mounting: "Air Vent Mount",
      rotation: "360 Degrees",
      compatibility: "Qi-Compatible Devices"
    }
  },
  {
    id: 14,
    name: "Bluetooth FM Transmitter",
    category: "Car Accessories",
    brand: "Generic",
    price: 2200,
    oldPrice: 2700,
    description: "Connect your phone to your car audio system with wireless Bluetooth music streaming.",
    images: [
      "/images/products/caraccessories/car3/img1.jpg",
      "/images/products/caraccessories/car3/img2.jpg",
      "/images/products/caraccessories/car3/img3.jpg"
    ],
    rating: 4.5,
    reviews: 54,
    stock: 25,
    isFeatured: false,
    isNew: false,
    isBestSeller: true,
    colors: ["Black"],
    specifications: {
      connectivity: "Bluetooth",
      connection: "FM Transmission",
      display: "LED Display",
      compatibility: "Cars with FM Radio"
    }
  },
  {
    id: 15,
    name: "Dual USB Car Charger",
    category: "Car Accessories",
    brand: "Generic",
    price: 1200,
    oldPrice: 1500,
    description: "Compact dual-port car charger for charging two devices conveniently during travel.",
    images: [
      "/images/products/caraccessories/car4/img1.jpg",
      "/images/products/caraccessories/car4/img2.jpg",
      "/images/products/caraccessories/car4/img3.jpg"
    ],
    rating: 4.6,
    reviews: 43,
    stock: 30,
    isFeatured: false,
    isNew: true,
    isBestSeller: false,
    colors: ["Black", "White"],
    specifications: {
      ports: "Dual USB",
      chargingSpeed: "Fast Charging",
      input: "12V-24V",
      compatibility: "Most Vehicles"
    }
  },

  {
    id: 16,
    name: "Dual USB-A Charger",
    category: "Chargers",
    brand: "Anker",
    price: 1800,
    oldPrice: 2200,
    description: "Compact dual USB-A wall charger that allows you to charge two devices conveniently.",
    images: [
      "/images/products/chargers/charger1/img1.png",
      "/images/products/chargers/charger1/img2.jpg"
    ],
    rating: 4.6,
    reviews: 75,
    stock: 25,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["White", "Black"],
    specifications: {
      ports: "2 USB-A",
      chargingSpeed: "Fast Charging",
      design: "Compact Wall Charger",
      compatibility: "Universal"
    }
  },
  {
    id: 17,
    name: "65W Multi-Port Charger",
    category: "Chargers",
    brand: "Baseus",
    price: 4500,
    oldPrice: 5500,
    description: "Powerful multi-port charger designed to charge smartphones, tablets and compatible laptops.",
    images: [
      "/images/products/chargers/charger2/img1.png",
      "/images/products/chargers/charger2/img2.avif"
    ],
    rating: 4.9,
    reviews: 110,
    stock: 15,
    isFeatured: true,
    isNew: true,
    isBestSeller: true,
    colors: ["Black", "White"],
    specifications: {
      wattage: "65W",
      ports: "Multi-Port",
      chargingTechnology: "Fast Charging",
      compatibility: "Compatible USB Devices"
    }
  },
  {
    id: 18,
    name: "GaN 30W Charger",
    category: "Chargers",
    brand: "Anker",
    price: 3500,
    oldPrice: 4200,
    description: "Small and efficient GaN wall charger offering convenient fast charging in a compact design.",
    images: [
      "/images/products/chargers/charger3/img1.avif",
      "/images/products/chargers/charger3/img2.jpg",
      "/images/products/chargers/charger3/img3.avif"
    ],
    rating: 4.8,
    reviews: 92,
    stock: 18,
    isFeatured: true,
    isNew: true,
    isBestSeller: false,
    colors: ["White", "Black"],
    specifications: {
      wattage: "30W",
      technology: "GaN",
      ports: "USB-C",
      compatibility: "Compatible USB-C Devices"
    }
  },
  {
    id: 19,
    name: "iPhone 20W Charger",
    category: "Chargers",
    brand: "Apple",
    price: 2800,
    oldPrice: 3500,
    description: "Compact 20W USB-C power adapter designed for fast charging compatible iPhone and other USB-C devices.",
    images: [
      "/images/products/chargers/charger4/img1.png",
      "/images/products/chargers/charger4/img2.avif",
      "/images/products/chargers/charger4/img3.avif",
      "/images/products/chargers/charger4/img4.avif",
      "/images/products/chargers/charger4/img5.avif"
    ],
    rating: 4.7,
    reviews: 135,
    stock: 30,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["White"],
    specifications: {
      wattage: "20W",
      ports: "USB-C",
      chargingTechnology: "Fast Charging",
      compatibility: "Compatible USB-C Devices"
    }
  },
  {
    id: 20,
    name: "Samsung Fast Charger",
    category: "Chargers",
    brand: "Samsung",
    price: 2500,
    oldPrice: 3200,
    description: "Reliable fast charging wall adapter designed for compatible Samsung Galaxy smartphones and other USB-C devices.",
    images: [
      "/images/products/chargers/charger5/img1.avif",
      "/images/products/chargers/charger5/img2.avif",
      "/images/products/chargers/charger5/img3.avif",
      "/images/products/chargers/charger5/img4.avif"
    ],
    rating: 4.8,
    reviews: 105,
    stock: 22,
    isFeatured: true,
    isNew: false,
    isBestSeller: true,
    colors: ["Black", "White"],
    specifications: {
      wattage: "25W",
      ports: "USB-C",
      chargingTechnology: "Super Fast Charging",
      compatibility: "Compatible Samsung Devices"
    }
  },
  {
  id: 21,
  name: "Anker 10000mAh Power Bank",
  category: "Power Banks",
  brand: "Anker",
  price: 3500,
  oldPrice: 4000,
  description: "Compact 10000mAh power bank for everyday charging.",
  images: [
    "/images/products/powerbanks/powerbank1/img1.jpg",
    "/images/products/powerbanks/powerbank1/img2.jpg",
    "/images/products/powerbanks/powerbank1/img3.jpg",
  ],
  rating: 4.7,
  reviews: 85,
  stock: 20,
  isFeatured: true,
  isNew: false,
  isBestSeller: true,
  colors: ["Black", "White"],
  specifications: {
    Capacity: "10000mAh",
    Brand: "Anker",
    Connectivity: "USB-A, USB-C",
  },
},
{
  id: 22,
  name: "Baseus 20000mAh Power Bank",
  category: "Power Banks",
  brand: "Baseus",
  price: 5500,
  oldPrice: 6000,
  description: "High-capacity power bank for multiple device charges.",
  images: [
    "/images/products/powerbanks/powerbank2/img1.jpg",
    "/images/products/powerbanks/powerbank2/img2.jpg",
    "/images/products/powerbanks/powerbank2/img3.jpg",
    "/images/products/powerbanks/powerbank2/img4.jpg",
  ],
  rating: 4.8,
  reviews: 62,
  stock: 15,
  isFeatured: true,
  isNew: true,
  isBestSeller: false,
  colors: ["Black", "White"],
  specifications: {
    Capacity: "20000mAh",
    Brand: "Baseus",
    Connectivity: "USB-A, USB-C",
  },
},
{
  id: 23,
  name: "Fast Charging Power Bank",
  category: "Power Banks",
  brand: "Generic",
  price: 3000,
  oldPrice: 3500,
  description: "Portable power bank with fast charging support.",
  images: [
    "/images/products/powerbanks/powerbank3/img1.jpg",
    "/images/products/powerbanks/powerbank3/img2.jpg",
    "/images/products/powerbanks/powerbank3/img3.jpg",
    "/images/products/powerbanks/powerbank3/img4.jpg",
  ],
  rating: 4.5,
  reviews: 48,
  stock: 18,
  isFeatured: false,
  isNew: true,
  isBestSeller: false,
  colors: ["Black"],
  specifications: {
    Capacity: "10000mAh",
    Brand: "Generic",
    Connectivity: "USB-A, USB-C",
  },
},
{
  id: 24,
  name: "Slim Portable Power Bank",
  category: "Power Banks",
  brand: "Generic",
  price: 2500,
  oldPrice: 3000,
  description: "Slim and lightweight power bank for daily use.",
  images: [
    "/images/products/powerbanks/powerbank4/img1.jpg",
    "/images/products/powerbanks/powerbank4/img2.jpg",
    "/images/products/powerbanks/powerbank4/img3.jpg",
    "/images/products/powerbanks/powerbank4/img4.jpg",
    "/images/products/powerbanks/powerbank4/img5.jpg",
  ],
  rating: 4.4,
  reviews: 35,
  stock: 12,
  isFeatured: false,
  isNew: false,
  isBestSeller: false,
  colors: ["Black", "Blue"],
  specifications: {
    Capacity: "10000mAh",
    Brand: "Generic",
    Connectivity: "USB-A, USB-C",
  },
},
{
  id: 25,
  name: "Digital Display Power Bank",
  category: "Power Banks",
  brand: "Generic",
  price: 4000,
  oldPrice: 4500,
  description: "Power bank with a digital battery percentage display.",
  images: [
    "/images/products/powerbanks/powerbank5/img1.jpg",
    "/images/products/powerbanks/powerbank5/img2.jpg",
    "/images/products/powerbanks/powerbank5/img3.jpg",
    "/images/products/powerbanks/powerbank5/img4.jpg",
    "/images/products/powerbanks/powerbank5/img5.jpg",
  ],
  rating: 4.6,
  reviews: 51,
  stock: 16,
  isFeatured: true,
  isNew: true,
  isBestSeller: false,
  colors: ["Black", "White"],
  specifications: {
    Capacity: "20000mAh",
    Brand: "Generic",
    Connectivity: "USB-A, USB-C",
  },
},
{
  id: 26,
  name: "Apple Watch Series 9",
  category: "Smart Watches",
  brand: "Apple",
  price: 12500,
  oldPrice: 14000,
  description: "Smartwatch with fitness tracking and everyday smart features.",
  images: [
    "/images/products/smartwatches/watch1/img1.jpg",
    "/images/products/smartwatches/watch1/img2.jpg",
    "/images/products/smartwatches/watch1/img3.jpg",
    "/images/products/smartwatches/watch1/img4.jpg",
  ],
  rating: 4.8,
  reviews: 92,
  stock: 12,
  isFeatured: true,
  isNew: true,
  isBestSeller: true,
  colors: ["Black", "Silver"],
  specifications: {
    Brand: "Apple",
    Display: "AMOLED",
    Connectivity: "Bluetooth",
    Features: "Fitness Tracking, Heart Rate Monitoring",
  },
},
{
  id: 27,
  name: "Samsung Galaxy Watch",
  category: "Smart Watches",
  brand: "Samsung",
  price: 10500,
  oldPrice: 12000,
  description: "Modern smartwatch for notifications, fitness, and daily use.",
  images: [
    "/images/products/smartwatches/watch2/img1.jpg",
  ],
  rating: 4.7,
  reviews: 68,
  stock: 10,
  isFeatured: true,
  isNew: false,
  isBestSeller: true,
  colors: ["Black", "Silver"],
  specifications: {
    Brand: "Samsung",
    Display: "AMOLED",
    Connectivity: "Bluetooth",
    Features: "Fitness Tracking, Heart Rate Monitoring",
  },
},
{
  id: 28,
  name: "T800 Ultra Smart Watch",
  category: "Smart Watches",
  brand: "Generic",
  price: 2500,
  oldPrice: 3000,
  description: "Affordable smartwatch with a large display and fitness features.",
  images: [
    "/images/products/smartwatches/watch3/img1.jpg",
    "/images/products/smartwatches/watch3/img2.jpg",
    "/images/products/smartwatches/watch3/img3.jpg",
  ],
  rating: 4.4,
  reviews: 45,
  stock: 20,
  isFeatured: false,
  isNew: true,
  isBestSeller: false,
  colors: ["Black", "Orange"],
  specifications: {
    Brand: "Generic",
    Display: "HD Touchscreen",
    Connectivity: "Bluetooth",
    Features: "Fitness Tracking, Notifications",
  },
},
{
  id: 29,
  name: "Mibro Lite Smart Watch",
  category: "Smart Watches",
  brand: "Mibro",
  price: 4500,
  oldPrice: 5000,
  description: "Stylish smartwatch with health monitoring and activity tracking.",
  images: [
    "/images/products/smartwatches/watch4/img1.jpg",
    "/images/products/smartwatches/watch4/img2.jpg",
    "/images/products/smartwatches/watch4/img3.jpg",
  ],
  rating: 4.5,
  reviews: 39,
  stock: 14,
  isFeatured: false,
  isNew: false,
  isBestSeller: true,
  colors: ["Black", "Blue"],
  specifications: {
    Brand: "Mibro",
    Display: "AMOLED",
    Connectivity: "Bluetooth",
    Features: "Fitness Tracking, Heart Rate Monitoring",
  },
},
{
  id: 30,
  name: "JBL Portable Bluetooth Speaker",
  category: "Speakers",
  brand: "JBL",
  price: 5500,
  oldPrice: 6500,
  description: "Portable Bluetooth speaker with clear sound and powerful bass.",
  images: [
    "/images/products/speakers/speaker1/img1.jpg",
    "/images/products/speakers/speaker1/img2.jpg",
    "/images/products/speakers/speakers1/img3.jpg",
  ],
  rating: 4.7,
  reviews: 65,
  stock: 15,
  isFeatured: true,
  isNew: true,
  isBestSeller: true,
  colors: ["Black", "Blue"],
  specifications: {
    Brand: "JBL",
    Connectivity: "Bluetooth",
    Features: "Portable, Wireless",
  },
},
{
  id: 31,
  name: "Wireless Bluetooth Speaker",
  category: "Speakers",
  brand: "Generic",
  price: 3000,
  oldPrice: 3500,
  description: "Compact wireless speaker for music at home or outdoors.",
  images: [
    "/images/products/speakers/speaker2/img1.jpg",
    "/images/products/speakers/speaker2/img2.jpg",
    "/images/products/speakers/speaker2/img3.jpg",
  ],
  rating: 4.5,
  reviews: 42,
  stock: 18,
  isFeatured: false,
  isNew: true,
  isBestSeller: false,
  colors: ["Black", "Red"],
  specifications: {
    Brand: "Generic",
    Connectivity: "Bluetooth",
    Features: "Portable, Wireless",
  },
},

];
