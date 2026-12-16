# ABHISHEK PATH — Backend Foundation (Phase 1)

यह **backend starter project** है। इसे आपके GitHub/Vercel account में अभी upload या deploy नहीं किया गया है। यह production-ready LIS नहीं है और इसमें अभी patient-entry UI/API, role-protected business APIs, report PDF, billing workflow या clinical validation पूरी नहीं है।

## इस starter में क्या है
- Next.js App Router + TypeScript
- Neon PostgreSQL के लिए Prisma ORM और PostgreSQL adapter
- Better Auth email/password authentication का शुरुआती integration
- Staff role field: `ADMIN`, `TECHNICIAN`, `PATHOLOGIST`, `RECEPTIONIST` (role authorization rules अभी सभी routes पर लागू नहीं हैं)
- Database models: users/sessions/accounts, patients, test categories, lab tests, orders, order items, results, invoices और audit logs
- `GET /api/health` database connection check
- `rateAtOrder` snapshot ताकि test rate बदलने पर पुराने order की rate सुरक्षित रहे

## अभी बाकी महत्वपूर्ण काम
1. GitHub repository में source upload और Vercel project link करना
2. Neon connection strings को सही Vercel environment में सेट करना
3. Database schema deploy करना और health endpoint test करना
4. Admin-only staff creation, login UI, session checks और प्रत्येक API पर role-based authorization
5. Patient/test/order/result/billing APIs और existing demo UI का सुरक्षित migration
6. Pathologist approval, audit trail coverage, report PDF, backups/restore, retention और security tests
7. Clinical test catalogue, units, reference ranges और critical limits का authorized pathologist से approval

## Local setup
1. Node.js LTS install करें।
2. इस folder में `.env.example` की copy बनाकर `.env` नाम दें।
3. Neon Console → Connect से **pooled** connection string `DATABASE_URL` में रखें। Direct connection string `DIRECT_URL` में रखें।
4. `BETTER_AUTH_SECRET` में कम-से-कम 32 characters का random secret रखें। इसे GitHub या chat में साझा न करें।
5. Local testing के लिए `BETTER_AUTH_URL=http://localhost:3000` रखें।
6. Terminal में चलाएँ:

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

7. `http://localhost:3000/api/health` खोलें। सफल connection पर JSON में `database: "connected"` दिखेगा। `db push` केवल खाली/नए development database पर चलाएँ; production data वाले database पर बिना review के न चलाएँ।

## Vercel setup
- Vercel project `abhishek-path` में `DATABASE_URL`, `DIRECT_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` जोड़ें। Values को कभी screenshot/chat में उजागर न करें।
- `BETTER_AUTH_URL` में deployed app का exact HTTPS URL रखें।
- GitHub repository को Vercel project से जोड़ें और Root Directory project folder रखें (यदि files repository root में upload हों तो `./`/root ही रखें)।
- Build command default `npm run build` रहने दें।
- Deployment के बाद `/api/health` खोलकर DB check करें।
- Database schema को पहले controlled setup step में apply करें; production पर `db push` blindly न चलाएँ।

## Mobile से GitHub पर upload
1. GitHub में अपनी खाली `Abhishek-Path-` repository खोलें।
2. इस ZIP को पहले फोन में download करके extract करें।
3. Extracted `abhishek-path-backend` folder के **अंदर की सभी files और folders** repository के root में upload करें; ZIP को अकेली file के रूप में upload न करें।
4. `.env` या कोई real password/secret upload न करें। केवल `.env.example` रखें।
5. Commit changes करें। उसके बाद Vercel में repository connect करें।

## Clinical / privacy safety
यह केवल शुरुआती engineering foundation है, validated medical device या production laboratory information system नहीं। अभी वास्तविक मरीजों की पहचान योग्य जानकारी न डालें। Production से पहले access control, encryption, backups, restore test, audit logging, legal/privacy review, clinical validation और end-to-end security testing आवश्यक हैं। Final reports केवल अधिकृत pathologist द्वारा approve होनी चाहिए।
