Warehouse Experts - how to run
1. Install Node.js (version 16 or newer) on the ADMIN computer.
2. Open a terminal in this folder and run:  node server.js
3. Admin opens http://localhost:3000
4. Students open http://<admin-computer-IP>:3000 on the same network (or your hosting domain).
All data (users, logins, logs, records) is stored in data/db.json on the server, so the admin sees everything.
Admin: admin / Admin@123 (change it in Admin > User Master). Students: student1 / Student@123, student2 / Student@123.
Opening index.html directly (without the server) works only as a single-computer demo.
Logo: replace img/logo.svg with your own logo (keep the same file name) to change it on the login page, sidebar and printouts.

NEW ADMIN ACCOUNTS
Only a signed-in admin can create admin accounts: Admin Panel > Create admin account, or Admin Panel > Users > Create account (choose Admin as role).
The login page only allows Student sign-up and Student/Admin sign-in.

CODES AND "ADD NEW" TYPES (all Master Data, Master Excel Upload and Transactions screens)
- Every Add form suggests the next code (C04, SKU004, INV-1003 ...). You can change it. Codes can be edited in any record.
- Master codes (Category, Sub category, Area, Customer, SKU, Employee, Delivery, Expense, Non Post, Van, GST HSN, SKU Enquiry,
  Prana Go device, Invoice no, User ID) cannot repeat; you get a message if you try.
- If you change a value other modules point to (a category name, an area name, a customer name, a SKU code, an invoice/indent no),
  the linked records are updated too and you are told how many.
- Every list field (Status, UOM, Type, Category, Area, Customer, SKU, Vendor, From/To, Bin, Role ...) is a dropdown with
  "+ Add new ...". The new value is saved and appears in every field that shares that list (e.g. one Vendor list for GRN,
  PO, Local PO and Vendor Payments; one Locations list for Indent and Stock Transfer).
- Admin Panel > Custom types shows, edits or deletes the values added this way.

ADMIN PANEL - ALL USERS
Admin Panel shows every user with colour-coded role tabs (Admin, Manager, Operator, Student). Export CSV, Export Excel and Print
work on the selected tab. Passwords are never exported or printed.
Status and role values show as colour pills (green = active/paid/approved, amber = pending/open/unpaid, red = inactive/rejected).


DASHBOARD
Dashboard shows Master Data setup step by step (17 steps, in order). Each step shows records count and opens its screen.
Every sidebar tab (Master Data, Master Excel Upload, Transactions, Reports, Admin Panel, Student Progress) was checked and opens without errors.
