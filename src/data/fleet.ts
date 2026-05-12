/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Car {
  id: string;
  name: string;
  type: 'Economy' | 'SUV' | 'Bakkie' | 'Luxury';
  price: number;
  image: string;
  seats: number;
  transmission: 'Manual' | 'Automatic';
  ac: boolean;
  luggage: number;
}

export const fleet: Car[] = [
  {
    id: '1',
    name: 'VW Polo Vivo',
    type: 'Economy',
    price: 350,
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Manual',
    ac: true,
    luggage: 2,
  },
  {
    id: '2',
    name: 'Toyota Corolla Quest',
    type: 'Economy',
    price: 450,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Automatic',
    ac: true,
    luggage: 3,
  },
  {
    id: '3',
    name: 'Toyota RAV4',
    type: 'SUV',
    price: 650,
    image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Automatic',
    ac: true,
    luggage: 4,
  },
  {
    id: '4',
    name: 'Toyota Hilux Double Cab',
    type: 'Bakkie',
    price: 850,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Manual',
    ac: true,
    luggage: 5,
  },
  {
    id: '5',
    name: 'Mercedes-Benz C-Class',
    type: 'Luxury',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    seats: 5,
    transmission: 'Automatic',
    ac: true,
    luggage: 3,
  },
];
