// Made-up demo data. Expiry is stored as days from today so the demo never goes stale.

export const shops = [
  { id: 's1', name: 'রহিম ট্রেডার্স', en: 'Rahim Traders', area: 'বগুড়া সদর', phone: '01711-204518', balance: 17000, limit: 40000, overdueDays: 0, onTime: 0.92 },
  { id: 's2', name: 'করিম কৃষি ঘর', en: 'Karim Krishi Ghor', area: 'শিবগঞ্জ', phone: '01819-552301', balance: 36500, limit: 40000, overdueDays: 22, onTime: 0.74 },
  { id: 's3', name: 'মা বীজ ভাণ্ডার', en: 'Maa Beej Bhandar', area: 'শেরপুর', phone: '01913-778122', balance: 61000, limit: 50000, overdueDays: 58, onTime: 0.48 },
  { id: 's4', name: 'সোনালী এগ্রো', en: 'Sonali Agro', area: 'ধুনট', phone: '01556-310944', balance: 8200, limit: 30000, overdueDays: 0, onTime: 0.97 },
  { id: 's5', name: 'নিউ কৃষক সেবা', en: 'New Krishok Seba', area: 'গাবতলী', phone: '01722-019455', balance: 24800, limit: 35000, overdueDays: 18, onTime: 0.81 },
  { id: 's6', name: 'হক এন্টারপ্রাইজ', en: 'Haque Enterprise', area: 'কাহালু', phone: '01611-845720', balance: 47000, limit: 45000, overdueDays: 41, onTime: 0.6 },
  { id: 's7', name: 'বিসমিল্লাহ বীজ ঘর', en: 'Bismillah Beej Ghor', area: 'নন্দীগ্রাম', phone: '01897-662013', balance: 12500, limit: 30000, overdueDays: 6, onTime: 0.88 },
  { id: 's8', name: 'আল-আমিন ট্রেডার্স', en: 'Al-Amin Traders', area: 'সারিয়াকান্দি', phone: '01788-430219', balance: 27400, limit: 30000, overdueDays: 9, onTime: 0.9 },
]

export const batches = [
  { id: 'A-102', product: 'হাইব্রিড ধান বীজ', kind: 'বীজ', unit: 'বস্তা', price: 1450, qty: 320, pace: 40, expiresIn: 570,
    shops: [{ shopId: 's1', qty: 40 }, { shopId: 's4', qty: 25 }, { shopId: 's7', qty: 30 }] },
  { id: 'P-221', product: 'সবুজরক্ষা 20SL', kind: 'কীটনাশক', unit: 'বোতল', price: 420, qty: 180, pace: 15, expiresIn: 38,
    shops: [{ shopId: 's2', qty: 24 }, { shopId: 's5', qty: 18 }] },
  { id: 'F-087', product: 'ফসলশিল্ড 50WP', kind: 'ছত্রাকনাশক', unit: 'প্যাকেট', price: 260, qty: 60, pace: 25, expiresIn: 21,
    shops: [{ shopId: 's3', qty: 40 }, { shopId: 's6', qty: 30 }] },
  { id: 'S-310', product: 'ভুট্টা বীজ 900M', kind: 'বীজ', unit: 'প্যাকেট', price: 780, qty: 400, pace: 20, expiresIn: 95,
    shops: [{ shopId: 's8', qty: 50 }, { shopId: 's1', qty: 20 }] },
  { id: 'S-415', product: 'সরিষা বীজ', kind: 'বীজ', unit: 'কেজি', price: 310, qty: 90, pace: 30, expiresIn: 140,
    shops: [{ shopId: 's4', qty: 60 }, { shopId: 's7', qty: 45 }] },
  { id: 'P-198', product: 'সবুজরক্ষা 20SL', kind: 'কীটনাশক', unit: 'বোতল', price: 420, qty: 0, pace: 15, expiresIn: -6,
    shops: [{ shopId: 's2', qty: 30 }, { shopId: 's6', qty: 22 }] },
]

export const log = [
  { id: 'l3', time: '১১:৪০', text: 'রহিম ট্রেডার্স: ৳5,000 জমা · SMS গেছে' },
  { id: 'l2', time: '১০:১৫', text: 'A-102 × 20 বস্তা → সোনালী এগ্রো · কোড মিলেছে' },
  { id: 'l1', time: '০৯:০২', text: '৬টি দোকানে বকেয়া রিমাইন্ডার SMS' },
]

export const approvals = [
  { id: 'ap1', kind: 'ফেরত', shopId: 's6', text: 'P-198 × 10 বোতল · মেয়াদ শেষ', amount: 4200 },
]

// Stock photos (Unsplash). They load in local dev; SmartImage falls back to an inline illustration where blocked.
export const photos = {
  field: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200&q=70',
  warehouse: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=70',
}
