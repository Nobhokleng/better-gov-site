# BetterGov Cambodia - Service Content Management

This guide explains how to add, edit, or remove government services displayed on the BetterGov Cambodia website.

## 📝 Editing Service Content

### Easy Method: Edit services.json

All service information is stored in the `services.json` file. You can edit this file with any text editor to update the service content.

### Service Data Structure

Each service requires the following information:

```json
{
  "id": 1,                                    // Unique number for the service
  "title": "Service Name",                    // Display name
  "description": "Brief service description", // What the service does
  "icon": "fa-icon-name",                    // Font Awesome icon (see icons list below)
  "iconColor": "bg-color-name",              // Background color class
  "category": "Service Category",             // Type of service
  "location": "Office/Ministry Name",         // Where to apply
  "address": "Full Address",                  // Location address
  "distance": "X.X km",                      // Distance from user
  "requirements": [                          // Array of required documents
    "Document 1",
    "Document 2"
  ],
  "process": "Description of the process",   // How to apply
  "fees": "Cost information",                // Service fees
  "hours": "Office hours"                    // When office is open
}
```

### 🎨 Available Icon Colors

Choose from these background colors for service icons:
- `bg-pink-500` (Pink)
- `bg-blue-500` (Blue)
- `bg-green-500` (Green)
- `bg-orange-500` (Orange)
- `bg-red-500` (Red)
- `bg-purple-500` (Purple)
- `bg-yellow-500` (Yellow)
- `bg-indigo-500` (Indigo)

### 🔧 Common Font Awesome Icons

Use these icon names (include the "fa-" prefix):
- `fa-baby` (Birth/Children)
- `fa-passport` (Travel/Identity)
- `fa-briefcase` (Business)
- `fa-car` (Transportation)
- `fa-heart` (Marriage/Family)
- `fa-home` (Property/Housing)
- `fa-graduation-cap` (Education)
- `fa-medkit` (Health)
- `fa-shield-alt` (Security/Police)
- `fa-balance-scale` (Legal/Courts)
- `fa-building` (Government Buildings)

## ✅ Adding a New Service

1. Open `services.json` in a text editor
2. Find the closing `]` of the services array
3. Add a comma after the last service entry
4. Add your new service data following the structure above
5. Save the file

Example:
```json
{
  "services": [
    // ... existing services ...
    {
      "id": 7,
      "title": "Tax Registration",
      "description": "Register for tax identification number",
      "icon": "fa-calculator",
      "iconColor": "bg-indigo-500",
      "category": "Tax Services",
      "location": "General Department of Taxation",
      "address": "Phnom Penh, Cambodia",
      "distance": "3.5 km",
      "requirements": [
        "Business license",
        "National ID card",
        "Bank account information"
      ],
      "process": "Submit registration form with required documents. Processing time is 5-7 business days.",
      "fees": "$10 registration fee",
      "hours": "Monday-Friday: 8:00 AM - 4:30 PM"
    }
  ]
}
```

## 🗑️ Removing a Service

1. Open `services.json`
2. Find the service you want to remove
3. Delete the entire service object (from `{` to `}`)
4. Remove any trailing comma if it's the last service
5. Save the file

## ✏️ Editing Existing Services

1. Open `services.json`
2. Find the service you want to edit
3. Modify any field while keeping the JSON structure intact
4. Save the file

## 🚨 Important Notes

- **JSON Format**: The file must be valid JSON. Use a JSON validator if unsure
- **Unique IDs**: Each service must have a unique `id` number
- **Commas**: Don't forget commas between services and fields
- **Quotes**: All text values must be in double quotes
- **Arrays**: Requirements must be in square brackets `[]`
- **Testing**: Test the website after changes to ensure it loads correctly

## 🔍 Troubleshooting

**Services not loading?**
- Check that `services.json` exists in the same folder as `better-gov.html`
- Validate JSON syntax using online JSON validators
- Check browser console (F12) for error messages
- Ensure web server is serving the files (don't open HTML directly in browser)

**Missing icons?**
- Verify icon name starts with `fa-`
- Check [Font Awesome icons](https://fontawesome.com/icons) for available options

## 🌐 Running the Website

Since the site now loads external JSON, you need to serve it through a web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000/better-gov.html`