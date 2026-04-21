with open('index.html', 'r') as f:
    content = f.read()

# Fix icon colors and names just in case they are user-controlled
content = content.replace('class="card-icon ${service.iconColor}"', 'class="card-icon ${escapeHtml(service.iconColor)}"')
content = content.replace('class="fas ${service.icon}"', 'class="fas ${escapeHtml(service.icon)}"')

# Ensure mapsUrl is encoded in case it contains quotes or brackets
content = content.replace('href="${service.mapsUrl}"', 'href="${escapeHtml(service.mapsUrl)}"')

with open('index.html', 'w') as f:
    f.write(content)

print("Modified index.html")
