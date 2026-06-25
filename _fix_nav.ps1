# Fix navigation links and add mobile menu to all pages

$files = @{
    'index.html' = 'Tienda'
    'tienda.html' = 'Tienda'
    'portafolio.html' = 'Portafolio'
    'personalizar.html' = 'Personalizar'
    'contacto.html' = 'Contacto'
}

foreach ($file in $files.Keys) {
    $path = "d:\PAGINA PANDA\$file"
    $content = Get-Content $path -Raw -Encoding UTF8

    # Fix nav links: replace href="#" with actual page links for nav items
    # Replace Tienda links
    $content = $content -replace 'href="#">Tienda</a>', 'href="tienda.html">Tienda</a>'
    $content = $content -replace 'href="#">Portafolio</a>', 'href="portafolio.html">Portafolio</a>'
    $content = $content -replace 'href="#">Personalizar</a>', 'href="personalizar.html">Personalizar</a>'
    $content = $content -replace 'href="#">Contacto</a>', 'href="contacto.html">Contacto</a>'
    
    # Fix logo link to go to index
    $content = $content -replace 'href="#">(<img[^>]*Logo[^>]*>)', 'href="index.html">$1'
    $content = $content -replace 'href="#">Panda Shop</a>', 'href="index.html">Panda Shop</a>'
    
    # Fix "Ver todo" link on index to go to tienda
    $content = $content -replace 'href="#">(\s*Ver todo)', 'href="tienda.html">$1'
    
    # Fix category card links on index to go to tienda
    # (these are the category image cards - link to tienda)
    
    # Add hamburger button for mobile if not present
    if ($content -notmatch 'id="mobile-menu-btn"') {
        # Add mobile menu button before the closing </div> of actions
        $content = $content -replace '(<button class="[^"]*md:hidden[^"]*")', '$1 id="mobile-menu-btn"'
    }
    
    # Add mobile menu div and main.js before </body>
    $mobileMenu = @"
<!-- Mobile Menu -->
<div id="mobile-menu" style="display:none;position:fixed;top:72px;left:0;right:0;bottom:0;background:#fcf9f8;z-index:49;padding:32px 20px;flex-direction:column;gap:16px;">
<a href="index.html" style="font-family:Montserrat,sans-serif;font-size:20px;font-weight:700;color:#000;padding:16px 0;border-bottom:1px solid #cfc4c5;">Inicio</a>
<a href="tienda.html" style="font-family:Montserrat,sans-serif;font-size:20px;font-weight:700;color:#000;padding:16px 0;border-bottom:1px solid #cfc4c5;">Tienda</a>
<a href="portafolio.html" style="font-family:Montserrat,sans-serif;font-size:20px;font-weight:700;color:#000;padding:16px 0;border-bottom:1px solid #cfc4c5;">Portafolio</a>
<a href="personalizar.html" style="font-family:Montserrat,sans-serif;font-size:20px;font-weight:700;color:#000;padding:16px 0;border-bottom:1px solid #cfc4c5;">Personalizar</a>
<a href="contacto.html" style="font-family:Montserrat,sans-serif;font-size:20px;font-weight:700;color:#000;padding:16px 0;border-bottom:1px solid #cfc4c5;">Contacto</a>
<a href="https://wa.me/584129796502" target="_blank" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;background:#00E5FF;color:#000;padding:14px 24px;border-radius:9999px;font-weight:600;font-size:14px;margin-top:16px;text-decoration:none;">WhatsApp</a>
</div>
<script src="js/main.js"></script>
"@

    if ($content -notmatch 'id="mobile-menu"') {
        $content = $content -replace '</body>', "$mobileMenu`n</body>"
    }

    # Add hamburger button if page doesn't have one
    if ($content -notmatch 'mobile-menu-btn' -and $content -notmatch 'md:hidden') {
        # Pages that don't have a mobile menu button - add one before actions closing div
    }

    Set-Content $path $content -Encoding UTF8
    Write-Host "Updated: $file"
}

Write-Host "All pages updated with navigation links and mobile menu!"
