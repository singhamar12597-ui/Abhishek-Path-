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

## Phase 2 additions — Doctor, referral and finance foundation

इस revision में ये foundational बदलाव जोड़े गए हैं:

- Better Auth का Next.js catch-all endpoint: `src/app/api/auth/[...all]/route.ts`
- Prisma client और auth config को `src/lib/` में रखा गया है ताकि `@/lib/...` imports resolve हों।
- `/api/health` database connectivity check जोड़ा गया है।
- Doctor directory schema: doctor code, name, qualification, specialization, clinic/hospital, mobile, address, locality, city, status और creator.
- Test order में optional referring doctor relation.
- Payment ledger: receipt number, payment/refund kind, amount, method, reference, date और staff member.
- Expense ledger: category, description, amount, payment method, date और staff member.

### अभी क्या बाकी है

यह अभी भी backend foundation है, पूर्ण operational LIS नहीं। Doctor CRUD screens/APIs, patient registration/order/payment/expense APIs, session and role authorization on every route, admin bootstrap, email verification delivery, migration review, tests, PDF reports, backups/restore और clinical validation अलग implementation steps हैं। Daily collection को ledger entries से calculate करना होगा; केवल order total को cash received नहीं मानना है।

### Safe setup

1. Vercel में `DATABASE_URL`, `DIRECT_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` को सही environments में configure करें। Secret values को chat या screenshots में share न करें।
2. `DATABASE_URL` को Neon pooled connection और `DIRECT_URL` को direct connection के रूप में configure करें।
3. Local/controlled environment में schema review के बाद migration बनाएं; production database पर blind `db push` न चलाएं।
4. `npm run db:generate` और migration apply करने के बाद `/api/health` जाँचें।
5. Login/authorization और security tests पूरे होने तक वास्तविक patient data दर्ज न करें।

Doctor/referral analytics केवल वास्तविक, दर्ज किए गए patient orders और payment ledger पर आधारित होने चाहिए। कोई काल्पनिक doctor या collection data seed नहीं किया गया है।

### Doctor entry fields (Admin/authorized staff UI to be built)

- Required: Doctor name and unique Doctor Code.
- Optional: qualification, specialization, clinic/hospital, mobile, email, locality, full address, PIN code and notes.
- Defaults: City = Prayagraj; State = Uttar Pradesh; Active = true.
- Patient test order can link one referring Doctor; blank means walk-in/self-referred.
- Do not prefill fabricated doctors. Add only verified doctors manually.

### Collection accounting rules

- Daily gross collection = successful PAYMENT ledger amounts for the date.
- Refunds are separately recorded as REFUND and subtracted for net receipts.
- UPI/Cash/Card/Bank Transfer remain separate payment methods.
- Outstanding due = billed order amount minus net payments received, not the sum of test referrals.
- Daily operating balance can show net receipts minus recorded expenses; this is an operational cash summary, not statutory accounting.
