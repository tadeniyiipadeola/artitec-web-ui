import type { Lot } from './LotCard';
import type { HierarchyData } from '@/services/developer/builder-scraper.service';

export const mockHierarchy: HierarchyData = {
  states: [
    {
      name: 'Texas',
      slug: 'texas',
      cities: [
        {
          name: 'Austin',
          communities: [
            { name: '6 Creeks', url: 'https://example.com/6-creeks' },
            { name: 'Aliana', url: 'https://example.com/aliana' },
            { name: 'Amira', url: 'https://example.com/amira' },
            { name: 'Travisso', url: 'https://example.com/travisso' },
          ],
        },
        {
          name: 'Houston',
          communities: [
            { name: 'Bridgeland', url: 'https://example.com/bridgeland' },
            { name: 'Cross Creek Ranch', url: 'https://example.com/cross-creek' },
            { name: 'Harvest Green', url: 'https://example.com/harvest-green' },
          ],
        },
        {
          name: 'San Antonio',
          communities: [
            { name: 'Alamo Ranch', url: 'https://example.com/alamo-ranch' },
            { name: 'Cibolo Canyons', url: 'https://example.com/cibolo-canyons' },
          ],
        },
      ],
    },
    {
      name: 'Colorado',
      slug: 'colorado',
      cities: [
        {
          name: 'Denver',
          communities: [
            { name: 'Inspiration', url: 'https://example.com/inspiration' },
            { name: 'Sterling Ranch', url: 'https://example.com/sterling-ranch' },
          ],
        },
      ],
    },
  ],
};

export const mockLots: Lot[] = [
  {
    id: '1',
    address: '14821 Daylily Drive',
    mls: '829103',
    price: 642900,
    status: 'Move-in Ready',
    lotSection: "50' Lot Section",
    plan: 'Plan 2910W',
    beds: 4,
    baths: 3.5,
    sqft: 2800,
    garage: 3,
    incentive: '$15K CLOSING',
  },
  {
    id: '2',
    address: '24103 Woodland Heights Dr',
    mls: '829104',
    price: 725000,
    status: 'Available',
    lotSection: "60' Lot Section",
    plan: 'Plan 3200S',
    beds: 5,
    baths: 4,
    sqft: 4100,
    garage: 3,
    image: 'https://images.unsplash.com/photo-1600596542815-60c37c6525fa?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: '3',
    address: '8927 Meadow Vista Ct',
    mls: '829105',
    price: 445000,
    status: 'Available',
    lotSection: "45' Lot Section",
    plan: 'Plan 1900A',
    beds: 3,
    baths: 2.5,
    sqft: 2500,
    garage: 2,
    incentive: 'FLEX CASH',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop',
  },
];
