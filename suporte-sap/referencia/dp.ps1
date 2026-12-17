<#
dp.ps1 - converte o XML do data preview do ADT (datapreview/freestyle) em tabela TSV legivel.
Uso:  powershell -ExecutionPolicy Bypass -File .\dp.ps1 .\MG-XXXXX\out\arquivo.xml [mais arquivos...]
Mostra totalRows x linhas retornadas (se totalRows for maior, o resultado veio CORTADO).
#>
param([Parameter(Mandatory = $true, ValueFromRemainingArguments = $true)][string[]]$Arquivos)
$NS = 'http://www.sap.com/adt/dataPreview'
foreach ($f in $Arquivos) {
  Write-Host "==== $f"
  $raw = Get-Content -LiteralPath $f -Raw -Encoding UTF8
  try { [xml]$x = $raw } catch { Write-Host "(nao e XML) $($raw.Substring(0, [Math]::Min(600, $raw.Length)))"; continue }
  $m = New-Object Xml.XmlNamespaceManager $x.NameTable
  $m.AddNamespace('dp', $NS)
  $cols = $x.SelectNodes('//dp:columns', $m)
  if ($cols.Count -eq 0) {
    # resposta de erro do ADT (exception) ou outro XML
    $msg = $x.SelectSingleNode('//*[local-name()="localizedMessage" or local-name()="message"]')
    if ($msg) { Write-Host "ERRO ADT: $($msg.InnerText)" } else { Write-Host $raw.Substring(0, [Math]::Min(600, $raw.Length)) }
    continue
  }
  $names = @(); $data = @()
  foreach ($c in $cols) {
    $names += $c.SelectSingleNode('dp:metadata', $m).GetAttribute('name', $NS)
    $data += , @($c.SelectNodes('dp:dataSet/dp:data', $m) | ForEach-Object { $_.InnerText })
  }
  $n = 0; foreach ($d in $data) { if ($d.Count -gt $n) { $n = $d.Count } }
  $tot = $x.SelectSingleNode('//dp:totalRows', $m).InnerText
  Write-Host "totalRows=$tot  retornadas=$n"
  Write-Output ($names -join "`t")
  for ($i = 0; $i -lt $n; $i++) {
    $row = for ($j = 0; $j -lt $names.Count; $j++) { if ($i -lt $data[$j].Count) { $data[$j][$i] } else { '' } }
    Write-Output ($row -join "`t")
  }
}
