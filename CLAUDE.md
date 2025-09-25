# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a single-page HTML application for "BetterGov Cambodia" - a civic service platform that helps citizens find and access public government services. The project is built as a static HTML site with embedded CSS and JavaScript.

## Architecture

**Single-File Architecture**: The entire application is contained in `better-gov.html` with:
- Inline CSS styles in the `<head>` section (lines 9-57)
- HTML structure defining the complete page layout (lines 59-138)
- Minimal JavaScript for dynamic functionality (lines 140-142)

**Key Components**:
- **Header**: Brand identity with navigation (lines 60-72)
- **Hero Section**: Main call-to-action area (lines 75-86)
- **Services Section**: Interactive service discovery with search functionality (lines 88-109)
- **About/Contact Sections**: Static informational content (lines 111-131)
- **Footer**: Copyright and basic information (lines 134-138)

**Technology Stack**:
- **Tailwind CSS**: Via CDN for styling framework
- **Font Awesome**: Via CDN for icons
- **Google Fonts**: Inter font family for typography
- **Vanilla JavaScript**: Minimal custom scripting

## Development Commands

Since this is a static HTML project with no build system:

**Local Development**:
```bash
# Serve the file locally (using any HTTP server)
python -m http.server 8000
# OR
npx serve .
# OR
php -S localhost:8000
```

**Testing**:
- Open `better-gov.html` directly in a browser for basic testing
- Use browser developer tools for debugging
- Test responsive design across different viewport sizes

## Key Features to Understand

**Location-Based Services**: The app is designed to detect user location and recommend nearest government services (UI components exist but backend implementation needed).

**Service Discovery**: Search functionality and dynamic service loading are prepared in the UI but require backend integration.

**Responsive Design**: Uses Tailwind CSS classes for mobile-first responsive layout with breakpoints.

## When Working on This Project

- **No Build Process**: Changes can be made directly to the HTML file
- **External Dependencies**: All CSS/JS frameworks are loaded via CDN
- **Testing**: Refresh browser after making changes
- **Styling**: Follow existing Tailwind CSS class patterns
- **Icons**: Use Font Awesome classes (fa-*) for consistency
- **Responsive**: Test on multiple screen sizes due to responsive design implementation