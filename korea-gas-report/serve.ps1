# 한국 반도체 × 산업용가스 연계맵 — 내 PC에서만 열리는 간이 웹서버
# 이 창을 닫으면 서버도 꺼집니다.
param([int]$Port = 8765, [switch]$NoBrowser)
$Root = $PSScriptRoot
$l = $null
foreach ($p in $Port..($Port + 20)) {
  try {
    $t = New-Object System.Net.HttpListener
    $t.Prefixes.Add("http://localhost:$p/")
    $t.Start(); $l = $t; $Port = $p; break
  } catch { }
}
if (-not $l) { Write-Host '사용 가능한 포트를 찾지 못했습니다.'; Read-Host '엔터를 누르면 닫힙니다'; exit 1 }
$url = "http://localhost:$Port/"
Write-Host ''
Write-Host "  한국 반도체 × 산업용가스 연계맵 : $url"
Write-Host '  브라우저가 자동으로 열립니다. 이 창을 닫으면 지도 서버가 꺼집니다.'
Write-Host ''
if (-not $NoBrowser) { Start-Process $url }
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json'; '.svg'='image/svg+xml'; '.png'='image/png' }
$rootFull = [IO.Path]::GetFullPath($Root)
while ($l.IsListening) {
  $ctx = $l.GetContext()
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
    if ($rel -eq '') { $rel = 'index.html' }
    $full = [IO.Path]::GetFullPath((Join-Path $Root $rel))
    if ($full.StartsWith($rootFull) -and (Test-Path $full -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($full)
      $ext = [IO.Path]::GetExtension($full).ToLower()
      if ($types.ContainsKey($ext)) { $ctx.Response.ContentType = $types[$ext] }
      $ctx.Response.ContentLength64 = $b.Length
      $ctx.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $ctx.Response.StatusCode = 404 }
  } catch { } finally { $ctx.Response.Close() }
}