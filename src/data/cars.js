export const carBrands = [
  {
    id: 'toyota',
    name: 'Toyota',
    models: ['Corolla', 'Yaris', 'Camry', 'Fortuner', 'Hilux', 'Land Cruiser', 'Prius'],
  },
  {
    id: 'honda',
    name: 'Honda',
    models: ['Civic', 'City', 'Accord', 'BR-V', 'HR-V', 'Vezel'],
  },
  {
    id: 'suzuki',
    name: 'Suzuki',
    models: ['Swift', 'Cultus', 'Alto', 'Wagon R', 'Mehran (Classic)', 'Jimny'],
  },
  {
    id: 'kia',
    name: 'Kia',
    models: ['Sportage', 'Sorento', 'Picanto', 'Stonic', 'Carnival'],
  },
  {
    id: 'hyundai',
    name: 'Hyundai',
    models: ['Tucson', 'Elantra', 'Sonata', 'Santa Fe', 'Ioniq'],
  },
  {
    id: 'mg',
    name: 'MG',
    models: ['HS', 'ZS', 'MG4', 'MG5'],
  },
  {
    id: 'changan',
    name: 'Changan',
    models: ['Alsvin', 'Oshan X7', 'Karvaan'],
  },
  {
    id: 'bmw',
    name: 'BMW',
    models: ['3 Series', '5 Series', '7 Series', 'X3', 'X5'],
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz',
    models: ['C-Class', 'E-Class', 'S-Class', 'GLC', 'GLE'],
  },
  {
    id: 'audi',
    name: 'Audi',
    models: ['A3', 'A4', 'A6', 'Q3', 'Q5'],
  },
  {
    id: 'other',
    name: 'Other',
    models: ['Other (specify in message)'],
  },
];

export const carYears = () => {
  const current = new Date().getFullYear();
  const years = [];
  for (let y = current + 1; y >= 1995; y -= 1) years.push(String(y));
  return years;
};

export const timeSlots = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
  '07:00 PM',
];
