# BetterGov Cambodia - Service Content Management

This guide explains how to add, edit, or remove government services displayed on the BetterGov Cambodia website.

## 📝 Editing Service Content

### Easy Method: Edit services.json

All service information is stored in the `services.json` file. You can edit this file with any text editor to update the service content.

### Service Data Structure

Each service requires the following bilingual information:

```json
{
  "id": 1,                                    // Unique number for the service
  "title": {                                  // Bilingual service name
    "km": "ឈ្មោះសេវាកម្មខ្មែរ",
    "en": "English Service Name"
  },
  "description": {                            // Bilingual description
    "km": "ការពិពណ៌នាសេវាកម្មជាភាសាខ្មែរ",
    "en": "English service description"
  },
  "icon": "fa-icon-name",                    // Font Awesome icon (see icons list below)
  "iconColor": "bg-color-name",              // Background color class
  "category": {                              // Bilingual service category
    "km": "ប្រភេទសេវាកម្ម",
    "en": "Service Category"
  },
  "location": {                              // Bilingual office/ministry name
    "km": "ការិយាល័យ/ក្រសួង",
    "en": "Office/Ministry Name"
  },
  "address": "Full Address",                 // Location address (single language)
  "mapsUrl": "https://maps.google.com?q=...", // Google Maps URL
  "phone": "+855 23 xxx xxx",               // Contact phone number
  "requirements": {                          // Bilingual required documents array
    "km": [
      "ឯកសារទី១",
      "ឯកសារទី២"
    ],
    "en": [
      "Document 1",
      "Document 2"
    ]
  },
  "process": {                               // Bilingual process description
    "km": "ការពិពណ៌នាដំណើរការជាភាសាខ្មែរ",
    "en": "English process description"
  },
  "fees": {                                  // Bilingual fee information
    "km": "ព័ត៌មានថ្លៃសេវាជាភាសាខ្មែរ",
    "en": "English fee information"
  },
  "hours": {                                 // Bilingual office hours
    "km": "ម៉ោងធ្វើការជាភាសាខ្មែរ",
    "en": "English office hours"
  }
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
      "title": {
        "km": "ការចុះបញ្ជីពន្ធ",
        "en": "Tax Registration"
      },
      "description": {
        "km": "ចុះបញ្ជីដើម្បីទទួលបានលេខសម្គាល់ពន្ធ",
        "en": "Register for tax identification number"
      },
      "icon": "fa-calculator",
      "iconColor": "bg-indigo-500",
      "category": {
        "km": "សេវាកម្មពន្ធ",
        "en": "Tax Services"
      },
      "location": {
        "km": "នាយកដ្ឋានពន្ធដារ",
        "en": "General Department of Taxation"
      },
      "address": "227 Preah Monivong Boulevard, Phnom Penh",
      "mapsUrl": "https://maps.google.com?q=General+Department+of+Taxation+227+Preah+Monivong+Boulevard+Phnom+Penh",
      "phone": "+855 23 430 426",
      "requirements": {
        "km": [
          "អាជ្ញាបណ្ណអាជីវកម្ម",
          "អត្តសញ្ញាណប័ណ្ណជាតិ",
          "ព័ត៌មានគណនីធនាគារ"
        ],
        "en": [
          "Business license",
          "National ID card",
          "Bank account information"
        ]
      },
      "process": {
        "km": "ដាក់ពាក្យសុំចុះបញ្ជីជាមួយឯកសារចាំបាច់។ ពេលវេលាដំណើរការ ៥-៧ ថ្ងៃធ្វើការ។",
        "en": "Submit registration form with required documents. Processing time is 5-7 business days."
      },
      "fees": {
        "km": "$១០ ថ្លៃចុះបញ្ជី",
        "en": "$10 registration fee"
      },
      "hours": {
        "km": "ថ្ងៃច័ន្ទ-ថ្ងៃសុក្រ: ម៉ោង ៨:០០ ព្រឹក - ម៉ោង ៤:៣០ ល្ងាច",
        "en": "Monday-Friday: 8:00 AM - 4:30 PM"
      }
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
- **Bilingual Structure**: All text fields (except address and phone) must have both `km` and `en` versions
- **Commas**: Don't forget commas between services and fields
- **Quotes**: All text values must be in double quotes
- **Arrays**: Requirements must be in square brackets `[]` with bilingual structure
- **Testing**: Test the website after changes to ensure it loads correctly in both languages

## 🔍 Troubleshooting

**Services not loading?**
- Check that `services.json` exists in the same folder as `index.html`
- Validate JSON syntax using online JSON validators
- Check browser console (F12) for error messages
- Verify bilingual structure: all text fields must have both `km` and `en` properties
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

Then visit `http://localhost:8000/` (index.html is served automatically)