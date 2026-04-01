export const mockFeed = Array.from({ length: 24 }).map((_, idx) => ({
  id: `feed-${idx + 1}`,
  type: idx % 3 === 0 ? 'reel' : 'post',
  user: `creator_${idx + 1}`,
  text: `Shosel trending moment #${idx + 1}`,
  likes: 500 + idx * 7,
  comments: 10 + idx,
  shares: 5 + idx
}));

export const mockReels = Array.from({ length: 12 }).map((_, idx) => ({
  id: `reel-${idx + 1}`,
  creator: `reel_maker_${idx + 1}`,
  caption: `India vibes #${idx + 1}`,
  videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
}));

export const products = [
  {
    id: 'shoe-1',
    name: 'Shosel Street Runner',
    brand: 'Shosel Gear',
    logo: '🛍️',
    category: 'Fashion',
    mrp: 2499,
    price: 1799,
    description: 'Lightweight sneaker built for daily urban wear.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80'
  },
  {
    id: 'tech-2',
    name: 'Creator Ring Light',
    brand: 'Shosel Studio',
    logo: '💡',
    category: 'Electronics',
    mrp: 1999,
    price: 1399,
    description: 'Portable light for reels, live streams, and product shoots.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80'
  },
  {
    id: 'home-3',
    name: 'Desk Organizer Set',
    brand: 'Shosel Home',
    logo: '🏠',
    category: 'Home',
    mrp: 1299,
    price: 899,
    description: 'Organize your creator desk with compact utility trays.',
    image: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=1200&q=80'
  }
];

export const walletTransactions = [
  { id: 'w1', type: 'Credit', amount: 400, note: 'Ad budget cashback' },
  { id: 'w2', type: 'Debit', amount: 120, note: 'Ad spend (₹1/hour)' },
  { id: 'w3', type: 'Credit', amount: 2500, note: 'Seller payout' }
];
