# Shosel Network – India's Own Social Network

A social-first platform blending feed + reels + messaging + commerce.

## Run

```bash
npm install
npm run dev
```

## Core routes

- `/` Home feed (posts + reels mix, ad pacing every 8 posts)
- `/reels` vertical reels (ad pacing every 7 reels)
- `/messages` chat UI (Firebase-ready)
- `/store` ecommerce catalog + search + category
- `/product/[id]` product detail
- `/checkout` COD checkout
- `/orders` cancel + seller notification payload view
- `/profile` user, wallet, seller dashboard

## Backend integration

- Supabase client: `lib/supabase.js`
- Firebase auth/firestore: `lib/firebase.js`
- API wrappers: `api/client.js`

## Notes

- Seller credit and ads billing are scaffolded in UI and product logic notes.
- Replace mock data in `lib/data.js` with real Supabase rows.
