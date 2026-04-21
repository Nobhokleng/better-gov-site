import re

with open('index.html', 'r') as f:
    content = f.read()

# Add escapeHtml function
escape_func = """
        function escapeHtml(unsafe) {
            if (unsafe == null) return '';
            return String(unsafe)
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }
"""

content = content.replace("        // ==================== GLOBAL STATE ====================",
                          "        // ==================== GLOBAL STATE ====================\n" + escape_func)

# Fix showErrorState
content = content.replace("${errorMessage}", "${escapeHtml(errorMessage)}")

# Fix renderServices
content = content.replace("${getLocalizedText(service.title)}", "${escapeHtml(getLocalizedText(service.title))}")
content = content.replace("${getLocalizedText(service.description)}", "${escapeHtml(getLocalizedText(service.description))}")
content = content.replace("${getLocalizedText(service.category)}", "${escapeHtml(getLocalizedText(service.category))}")
content = content.replace("${getLocalizedText(service.location)}", "${escapeHtml(getLocalizedText(service.location))}")

# Fix showServiceDetail (including map and phone that might be XSSable)
content = content.replace("${getLocalizedText(service.process)}", "${escapeHtml(getLocalizedText(service.process))}")
content = content.replace("${getLocalizedText(service.fees)}", "${escapeHtml(getLocalizedText(service.fees))}")
content = content.replace("${getLocalizedText(service.hours)}", "${escapeHtml(getLocalizedText(service.hours))}")
content = content.replace("${service.address}", "${escapeHtml(service.address)}")
content = content.replace("${service.phone}", "${escapeHtml(service.phone)}")

# Required Documents mapping
content = content.replace("req => `<li>${req}</li>`", "req => `<li>${escapeHtml(req)}</li>`")

with open('index.html', 'w') as f:
    f.write(content)

print("Modified index.html")
