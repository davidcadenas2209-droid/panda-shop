# Add hamburger menu button to pages that don't have one

$pages = @('index.html', 'tienda.html', 'portafolio.html', 'personalizar.html', 'contacto.html')

foreach ($page in $pages) {
    $path = "d:\PAGINA PANDA\$page"
    $content = Get-Content $path -Raw -Encoding UTF8
    
    if ($content -notmatch 'menu</span>') {
        # Add hamburger button before the last </div> in the navbar actions area
        # Find the pattern: person icon button followed by closing divs
        $hamburger = '<button class="md:hidden p-2 text-primary hover:bg-surface-container-low rounded-full" id="mobile-menu-btn"><span class="material-symbols-outlined">menu</span></button>'
        
        # Insert before the closing </div> of the nav actions container
        # Look for the person button's parent closing
        $content = $content -replace '(</button>\s*</div>\s*</div>\s*</nav>)', "$hamburger`$1"
        
        Set-Content $path $content -Encoding UTF8
        Write-Host "Added hamburger to $page"
    } else {
        Write-Host "Hamburger already exists in $page"
    }
}
