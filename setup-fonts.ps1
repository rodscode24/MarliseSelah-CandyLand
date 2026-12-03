$ErrorActionPreference = 'Stop'
$folder = Join-Path $PSScriptRoot 'assets/fonts'
New-Item -ItemType Directory -Force -Path $folder | Out-Null
$base = 'https://raw.githubusercontent.com/google/fonts/main/ofl'
$files = @{
 'Coiny-Regular.ttf' = 'coiny/Coiny-Regular.ttf'
 'BreeSerif-Regular.ttf' = 'breeserif/BreeSerif-Regular.ttf'
 'Nunito.ttf' = 'nunito/Nunito%5Bwght%5D.ttf'
 'Coiny-LICENSE.txt' = 'coiny/OFL.txt'
 'BreeSerif-LICENSE.txt' = 'breeserif/OFL.txt'
 'Nunito-LICENSE.txt' = 'nunito/OFL.txt'
}
foreach ($name in $files.Keys) {
 Invoke-WebRequest -UseBasicParsing -Uri "$base/$($files[$name])" -OutFile (Join-Path $folder $name)
}
Write-Host 'Local fonts and licenses downloaded. Upload the website to GitHub.'
