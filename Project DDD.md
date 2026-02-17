# Project: OpenSource Jewelry & Pawn Manager (JPM-OS)
**Status:** Inception / Requirement Gathering
**Tech Stack:** Electron (React + Node.js) + SQLite

## 1. Business Logic & Scope
### A. Inventory Management (Jewelry Specific)
- **Requirement:** Must handle unique items (not just SKU counts).
- **Attributes:** Gross Wt, Net Wt, Stone Wt, Purity (Kt), HUID, Bin Location.
- **Pricing:** Dynamic calculation based on Daily Metal Rate.
- **Pending Decision:** How to handle "Old Gold" exchange? (Purchase vs. Credit).

### B. Pawn Brokerage (Loans)
- **Requirement:** Loan creation against collateral (Gold/Silver).
- **Key Features:**
    - LTV (Loan to Value) calculation.
    - Interest calculation engine.
    - Auction alerts for overdue loans.
    - Pawn ticket generation (Legal compliance).
    - **Interest Logic (Specifics):**
        - **Official (Legal) View:**
            - Rate: 14% Per Annum (Configurable).
            - Frequency: 24 parts/year (Semi-monthly steps).
            - Logic: `Ceil(Days / 15) * 0.5` months. (e.g., 1-15 days = 0.5mo, 16-30 days = 1mo).
            - **Day Count:** Strict count (Pledge Date + 15 days), not Calendar month boundaries.
        - **Unofficial (Internal) View:**
            - Visibility: Protected/Hidden toggle.
            - Rate: Tiered based on Principal (e.g., <10k = 3%/mo, >=10k = 2%/mo).
            - Frequency: Full Month basis (no half-month splits).
            - **Rounding:** Strict. (1 month + 1 day = 2 months).
            - **Override:** Editable field to waive the strict extra month.
            - **Advance Interest:** Option to deduct 1st month interest upfront.
                - Logic: Principal = 100. Unofficial Disbursed = 97. Official Disbursed = 100.
                - Settlement: If settled within prepaid period, Collectable = Principal (100).
            - **Penalty:** Optional editable field for loans > 1 year.
        - **Collection:** Auto-calculated but editable fields for Amount and Duration.
            - **Rounding:** Default to nearest floor integer.
            - **Manual Override:** Final amount editable (e.g., to round to nearest 10).
    - **Payment & Deposits:**
        - Support partial payments (Deposit Amount or Interest Payment).
        - **Rule:** Interest continues to calculate on the *Original Principal* regardless of deposits (until renewal).
        - **Payment Mode Constraint:** Interest payments must be **CASH ONLY**. Principal repayments can be Any Mode.
    - **Renewal / Re-pledge (Quick Action):**
        - Workflow: Settle Old Receipt -> Create New Receipt.
        - Data Transfer: Carries over Customer & Items (editable).
        - Financials: New Principal (Higher/Lower).
        - Linkage: Parent-Child relationship (Receipt 1 -> Receipt 2).

### C. Schemes (Savings)
- **Requirement:** Monthly installment tracking.
- **Types:**
    1. **Simple Savings:** Wallet-style deposit.
    2. **Fixed Installment (11 Months):**
        - Fixed amount (multiples of 500, range 1000-10000).
        - Bonus: 80% of 1 month installment added at redemption.
        - Redemption: Total = (11 * Installment) + (0.8 * Installment).
    3. **Gold Booking (Weight Accumulation):**
        - Customer pays cash -> Converted to Gold Weight at *Day's Rate*.
        - Redemption: Bill Weight - Accumulated Weight = Net Payable Weight.
        - Making Charges: Calculated on the full weight of the new item.

## 2. Open Questions (To be answered by User)
1. **Making Charges:** Do we support Fixed, Percentage, and Per-Gram methods simultaneously?
2. **Taxation:** Is this for a specific region (e.g., GST in India, VAT in UAE, Sales Tax in USA)? This affects the billing logic significantly.
3. **Tech Stack:** Do you have a preference? (e.g., Python/Django, Node/React, Java/Spring)?
4. **Deployment:** Is this Desktop-based (Electron) for offline use, or Web-based (Cloud)?

## 3. Action Items
- [ ] Define the Interest Calculation Algorithm.
- [x] Decide on the Database Schema for the "Pawn/Customer" entity.
- [x] Decide on the Database Schema for the "Inventory" entity.
- [x] Select the Technology Stack (Electron + React + SQLite).

### D. Technical Architecture Decisions
- **Database:** SQLite (via Prisma ORM).
    - *Reason:* Zero-config, single-file, 100% offline reliability.
    - *Migration Path:* Prisma allows switching to PostgreSQL later with minimal code changes.
- **Dual Ledger Strategy:** Single Table with explicit columns (`official...`, `unofficial...`).
    - *Reason:* Ensures atomicity of transactions (one physical payment event = one database row). Simplifies "Profit" calculations which require data from both ledgers.

### E. Schema Design (Pawn Module)
- **Customer:** Includes KYC (Aadhar/PAN), Relation (S/o, W/o), and Nominee.
- **PawnLoan:**
    - `principalAmount`: Official Loan Amount.
    - `officialDisbursed`: Amount recorded in white book (usually = Principal).
    - `unofficialDisbursed`: Actual Cash given (e.g., 97 if advance interest taken).
    - `internalRate`: The secret rate (2% or 3%).
    - `storageLocation`: Physical location of the bag.
    - `parentLoanId`: Links old loans to new renewals.
- **PawnItem:** Stores Gross/Net/Stone weights and Purity.

### F. Schema Design (Inventory Module)
- **Configuration:**
    - `MetalGroup` (Gold, Silver) & `Purity` (22K, 18K).
    - `ProductCategory` (Chain) & `Design` (Flat Delhi).
    - `MakingChargeRule`: Automates tagging by pre-filling MC based on Design/Weight/Supplier.
- **Stock Types:**
    - **Tagged (InventoryItem):** Unique items with Barcode/HUID.
        - Attributes: Gross/Net/Stone Wt, VA, MC.
        - `totalCostPercentage`: Stores the "97%" value for the secret code generation.
    - **Untagged (InventoryBox):** Bulk stock tracked by weight (e.g., "Fancy Tops Box").
        - Features: Audit logs for weight verification.
        - Flow: Items can be "born" from a box (reducing box weight).

### G. Services & Orders
- **Custom Orders:** Track customer requests, due dates (for reminders), and advance payments.
- **Repairs:** Track item receipt, issue description, due dates, and repair status.

### H. Payment Logic
- **Supported Modes:** Cash, UPI, Card, Cheque, NEFT.
- **Constraints:**
    - **Pawn Interest:** CASH ONLY.
    - **Pawn Principal:** All Modes.
    - **Schemes/Billing:** All Modes.

### I. Billing & Taxation
- **GST Logic:**
    - **Rate:** Configurable per category (Gold 3%, Silver 3%, Stone, Repair).
    - **Gross Value:** `(Metal Value + Making Charges + Stone Value)`.
    - **Taxable Value:** `Gross Value - (Manual Discounts + Scheme Redemption)`.
    - **Tax Calculation:** `Taxable Value * GST Rate`.
    - **Net Receivable:** `Taxable Value + GST`.
- **Invoice Structure:**
    - Supports multiple items (Sales, Repairs).
    - Supports multiple Scheme Redemptions in a single bill.
    - Payment Split: Cash, Card, UPI, Scheme Adjustment.

### J. Partner Management
- **Suppliers:** Source of Inventory Items (tracked during tagging).
- **Karigars (Smiths):** Assignees for Repairs and Custom Orders.

### K. Stock Audit
- **Technology:** Barcode & RFID support.
- **Workflow:**
    - Start Audit Session.
    - Scan Items (RFID bulk scan or Barcode).
    - System flags: Missing Items, Weight Mismatches, Location Mismatches.

### L. Daily Operations
- **Rate Entry:**
    - **Input:** Base "Pure Rate" (e.g., Market Rate 14000).
    - **Logic:**
        - Step 1: Remove Tax (if inclusive). `Base / (1 + TaxRate)`. (e.g., 14000 / 1.03).
        - Step 2: Apply Purity Factor. `Result * Factor`.
        - *Default Factor:* Purity Percentage (e.g., 91.6% = 0.916).
        - *Custom Factor:* User defined (e.g., 0.925 for specific 22K rule).
- **Day Close:**
    - **Cash:** Reconcile System Cash vs. Physical Cash.
    - **Stock:** Snapshot of total weights per Metal Group.
    - **Status:** Marks the day as "Closed" preventing back-dated edits.

### M. Financial Year
- **Purpose:** Reset invoice numbering (optional) and manage accounting periods.
- **Status:** Active / Closed.
