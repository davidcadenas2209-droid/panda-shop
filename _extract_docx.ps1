Add-Type -AssemblyName 'System.IO.Compression.FileSystem'
$zip = [System.IO.Compression.ZipFile]::OpenRead('d:\PAGINA PANDA\Resumen de Perfil.docx')
$entry = $zip.GetEntry('word/document.xml')
$stream = $entry.Open()
$reader = New-Object System.IO.StreamReader($stream)
$xml = $reader.ReadToEnd()
$reader.Close()
$stream.Close()
$zip.Dispose()

# Parse XML and extract text
$xmlDoc = [xml]$xml
$ns = New-Object System.Xml.XmlNamespaceManager($xmlDoc.NameTable)
$ns.AddNamespace('w', 'http://schemas.openxmlformats.org/wordprocessingml/2006/main')
$textNodes = $xmlDoc.SelectNodes('//w:t', $ns)
$fullText = ''
$lastPara = ''
foreach ($node in $textNodes) {
    $parent = $node.ParentNode
    while ($parent -and $parent.LocalName -ne 'p') {
        $parent = $parent.ParentNode
    }
    $paraId = if ($parent) { $parent.GetHashCode() } else { 0 }
    if ($paraId -ne $lastPara -and $lastPara -ne '') {
        $fullText += "`n"
    }
    $fullText += $node.InnerText
    $lastPara = $paraId
}
Write-Host $fullText
