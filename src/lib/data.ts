export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  imageId: string;
};

export const services: Service[] = [
  {
    id: 'classic-haircut',
    name: 'The Gilded Cut',
    description: 'A precision haircut and style, finished with a classic straight razor neck shave and hot towel treatment.',
    price: '€75',
    duration: '60 mins',
    imageId: 'service1'
  },
  {
    id: 'luxury-shave',
    name: 'The Sovereign Shave',
    description: 'A traditional hot towel shave using premium pre-shave oils, rich lather, and a post-shave balm for the ultimate smooth finish.',
    price: '€60',
    duration: '45 mins',
    imageId: 'service2'
  },
  {
    id: 'grooming-package',
    name: 'The Emperor\'s Package',
    description: 'The complete grooming experience. Includes The Gilded Cut and The Sovereign Shave for a truly refined look.',
    price: '€120',
    duration: '105 mins',
    imageId: 'service3'
  },
  {
    id: 'beard-trim',
    name: 'The Bronze Beard Trim',
    description: 'Expert shaping and trimming of your beard, complete with a lineup and application of our signature beard oil.',
    price: '€45',
    duration: '30 mins',
    imageId: 'service4'
  },
    {
    id: 'facial-treatment',
    name: 'The Golden Facial',
    description: 'A revitalizing facial treatment designed to cleanse, exfoliate, and hydrate the skin, leaving you with a radiant glow.',
    price: '€90',
    duration: '60 mins',
    imageId: 'service5'
  },
    {
    id: 'executive-retreat',
    name: 'The Executive Retreat',
    description: 'Unwind with a full package including a haircut, shave, and facial. A true escape for the modern gentleman.',
    price: '€200',
    duration: '180 mins',
    imageId: 'service6'
  },
];
