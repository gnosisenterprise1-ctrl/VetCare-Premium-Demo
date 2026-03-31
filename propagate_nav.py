import os
import glob
import re

directory = "./admin"
files = glob.glob(os.path.join(directory, "*.html"))

# Part 1: Update Sidebar
facturacion_link = """            <a href="inventario.html" class="nav-item">
                <i data-lucide="package"></i> Inventario Farmacia
            </a>
            <a href="facturacion.html" class="nav-item">
                <i data-lucide="file-text"></i> Facturación
            </a>"""

old_inventario_link = """            <a href="inventario.html" class="nav-item">
                <i data-lucide="package"></i> Inventario Farmacia
            </a>"""

# Part 2: Fix Popups by making them context-specific
# We will inject context variables based on filename

for filepath in files:
    filename = os.path.basename(filepath)
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. Update Sidebar if not already updated (and it's not the facturacion file itself which already has it)
    if 'href="facturacion.html"' not in content:
        content = content.replace(old_inventario_link, facturacion_link)

    # 2. Fix the active class in sidebar
    # First remove all active classes
    content = re.sub(r'class="nav-item active"', 'class="nav-item"', content)
    # Add active class back to the correct item
    if filename == "pension-admin.html":
        content = content.replace('href="pension-admin.html" class="nav-item"', 'href="pension-admin.html" class="nav-item active"')
    elif filename == "inventario.html":
        content = content.replace('href="inventario.html" class="nav-item"', 'href="inventario.html" class="nav-item active"')
    elif filename == "agenda.html":
        content = content.replace('href="agenda.html" class="nav-item"', 'href="agenda.html" class="nav-item active"')
    elif filename == "expedientes.html":
        content = content.replace('href="expedientes.html" class="nav-item"', 'href="expedientes.html" class="nav-item active"')
    elif filename == "pagos.html":
        content = content.replace('href="pagos.html" class="nav-item"', 'href="pagos.html" class="nav-item active"')
    elif filename == "configuracion.html":
        content = content.replace('href="configuracion.html" class="nav-item"', 'href="configuracion.html" class="nav-item active"')
    elif filename == "index.html":
        content = content.replace('href="index.html" class="nav-item"', 'href="index.html" class="nav-item active"')

    # 3. Contextualize the "New" button based on the page
    if filename == "inventario.html":
        content = content.replace("newIngress()", "newProduct()")
        content = content.replace("<h1>Panorama Central (Tiempo Real)</h1>", "<h1>Inventario Farmacia</h1>")
    elif filename == "agenda.html":
        content = content.replace("newIngress()", "newAppointment()")
    elif filename == "pension-admin.html":
        content = content.replace("newIngress()", "newPension()")
    elif filename == "pagos.html":
        content = content.replace("newIngress()", "newPayment()")

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Propagated navigation and specific fixes to {filepath}")
