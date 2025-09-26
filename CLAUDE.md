# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

BetterGov Cambodia is a bilingual (Khmer/English) single-page web application that helps Cambodian citizens find and access government services. The project serves as a civic service discovery platform with geolocation-aware service recommendations.

## Architecture

**Multi-File Architecture**:
- `index.html` - Main application file with embedded CSS and JavaScript
- `services.json` - External JSON data file containing all service information
- `README.md` - Content management guide for non-technical users

**Data-Driven Design**: The application loads service data dynamically from `services.json`, enabling easy content updates without touching code.

**Key Components**:
- **Bilingual Support**: Complete Khmer/English language switching with data attributes
- **Dynamic Service Loading**: Pagination system loading services in batches of 4
- **Search Functionality**: Real-time search across service titles and descriptions
- **Modal System**: Detailed service information displayed in overlays
- **Responsive Design**: Mobile-first layout with Tailwind CSS breakpoints

**Technology Stack**:
- **Tailwind CSS**: Via CDN for utility-first styling
- **Font Awesome 6.4.0**: For consistent iconography
- **Google Fonts**: Montserrat (headings), Noto Sans (Latin), Noto Sans Khmer (Khmer text)
- **Vanilla JavaScript**: ES6+ features with async/await for JSON loading

## Development Commands

**Local Development** (Required due to JSON loading):
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

**Access**: Navigate to `http://localhost:8000/` (index.html is served automatically)

**Note**: Direct file opening (`file://`) will not work due to CORS restrictions when loading `services.json`.

## Data Management

**Service Content**: All service information is stored in `services.json` with bilingual structure:
```json
{
  "title": {"km": "Khmer text", "en": "English text"},
  "description": {"km": "Khmer description", "en": "English description"}
}
```

**Content Updates**: Non-technical users can edit `services.json` directly following the structure documented in `README.md`.

**Service Properties**: Each service includes title, description, icon, location, requirements, process, fees, and hours in both languages.

## Language System

**Implementation**: Uses data attributes for language switching:
- `data-km` and `data-en` attributes on HTML elements
- JavaScript `switchLanguage()` function updates all text content
- Service data loaded based on `currentLanguage` variable

**Default Language**: Khmer (`km`) with English (`en`) toggle available

## Key Features

**Service Discovery**:
- Real-time search across bilingual content
- Category-based organization
- Pagination for performance (4 services per page)

**Location Integration**:
- Ready for geolocation API integration
- Distance calculations prepared in data structure
- Google Maps integration for service locations

**Accessibility**:
- Proper Khmer font loading (Noto Sans Khmer)
- High contrast design elements
- Keyboard navigation support for modals

## When Working on This Project

- **Content Changes**: Edit `services.json` for service updates, not HTML
- **Styling**: Follow existing Tailwind pattern with CSS custom properties
- **Icons**: Use Font Awesome 6.x classes (fa-*) matching existing service categories
- **Language Support**: Ensure all new text has both Khmer and English versions
- **Testing**: Test both languages and various viewport sizes
- **File Structure**: Maintain the simple structure - avoid complex build processes