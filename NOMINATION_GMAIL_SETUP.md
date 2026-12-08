# Student Nomination Form → Gmail Setup (Web3Forms)

The interactive **Student Nomination Form** (`src/components/StudentNominationModal.tsx`) sends every student submission via **Web3Forms** (`https://api.web3forms.com/submit`) straight to the Gmail address linked to your Web3Forms access key.

## Configuration

1. **Access Key**
   - Stored in `.env.local` as `VITE_WEB3FORMS_ACCESS_KEY`.
   - To switch to a different Gmail address later, generate a new key at [web3forms.com](https://web3forms.com), update `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` (and `DEFAULT_WEB3FORMS_ACCESS_KEY` in `src/components/StudentNominationModal.tsx`), and restart `npm run dev` / rebuild.

2. **Fields Sent to Your Gmail**
   - `name`
   - `usn_or_roll_no`
   - `semester`
   - `role_applied_for`
   - `statement_of_intent`
   - `relevant_skills_experience`
   - `previous_leadership_roles`
   - `signature_mode` & `signature`
   - `submitted_at`

> Optional: A Google Apps Script webhook is also available in `google-apps-script/NominationFormWebhook.gs` if you ever want to log submissions into Google Sheets as well.
