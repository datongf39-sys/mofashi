$root = Split-Path -Parent $PSScriptRoot
$map = @{
  "assets\img\scene\gate.jpg"        = "https://aka.doubaocdn.com/s/bhCDYJ0tdw"
  "assets\img\scene\mirror.jpg"      = "https://aka.doubaocdn.com/s/fA4YlttGuE"
  "assets\img\scene\hall.jpg"        = "https://aka.doubaocdn.com/s/d6cd3FUVh4"
  "assets\img\scene\avenue.jpg"      = "https://aka.doubaocdn.com/s/7Zih7X1niG"
  "assets\img\scene\garden.jpg"      = "https://aka.doubaocdn.com/s/KfhwJK7lCR"
  "assets\img\scene\plaza.jpg"       = "https://aka.doubaocdn.com/s/jqMD87VdVv"
  "assets\img\scene\field.jpg"       = "https://aka.doubaocdn.com/s/AA1qqlc1q3"
  "assets\img\scene\corridor.jpg"    = "https://aka.doubaocdn.com/s/syUwoIPhXV"
  "assets\img\scene\bath.jpg"        = "https://aka.doubaocdn.com/s/J7kcMiRsi0"
  "assets\img\scene\library.jpg"     = "https://aka.doubaocdn.com/s/q4uvnoonBR"
  "assets\img\preset\human-m.jpg"    = "https://aka.doubaocdn.com/s/tIvhdjxgWw"
  "assets\img\preset\human-f.jpg"    = "https://aka.doubaocdn.com/s/BmcVMBbAI2"
  "assets\img\preset\elf-m.jpg"      = "https://aka.doubaocdn.com/s/unUnWeT3LS"
  "assets\img\preset\elf-f.jpg"      = "https://aka.doubaocdn.com/s/VT4ZP8fiOX"
  "assets\img\preset\vampire-m.jpg"  = "https://aka.doubaocdn.com/s/ysWcD3vPot"
  "assets\img\preset\vampire-f.jpg"  = "https://aka.doubaocdn.com/s/2hVWyfeff8"
  "assets\img\preset\dwarf-m.jpg"    = "https://aka.doubaocdn.com/s/0BVPheCLyh"
  "assets\img\preset\dwarf-f.jpg"    = "https://aka.doubaocdn.com/s/uyFUURifxq"
  "assets\img\preset\merfolk-m.jpg"  = "https://aka.doubaocdn.com/s/BOPEP4aO9y"
  "assets\img\preset\merfolk-f.jpg"  = "https://aka.doubaocdn.com/s/NIkwIv4QhU"
  "assets\img\preset\orc-m.jpg"      = "https://aka.doubaocdn.com/s/WRK47BugAF"
  "assets\img\preset\orc-f.jpg"      = "https://aka.doubaocdn.com/s/xhbiml8Vlq"
  "assets\img\preset\darkelf-m.jpg"  = "https://aka.doubaocdn.com/s/UanEFlUl6S"
  "assets\img\preset\darkelf-f.jpg"  = "https://aka.doubaocdn.com/s/FjDCjmX9wL"
  "assets\img\preset\halfling-m.jpg" = "https://aka.doubaocdn.com/s/9oejknPENW"
  "assets\img\preset\halfling-f.jpg" = "https://aka.doubaocdn.com/s/Lg3KIyB7GR"
  "assets\img\preset\dragonborn-m.jpg" = "https://aka.doubaocdn.com/s/8bhShwaMeJ"
  "assets\img\preset\dragonborn-f.jpg" = "https://aka.doubaocdn.com/s/hPfEgMI30U"
  "assets\img\preset\fey-m.jpg"      = "https://aka.doubaocdn.com/s/Ey2iiguZvV"
  "assets\img\preset\fey-f.jpg"      = "https://aka.doubaocdn.com/s/miRnoe5C67"
  "assets\img\preset\mixed-m.jpg"    = "https://aka.doubaocdn.com/s/YIkPyxArfL"
  "assets\img\preset\mixed-f.jpg"    = "https://aka.doubaocdn.com/s/9jrJseRg41"
}
foreach ($rel in $map.Keys) {
  $out = Join-Path $root $rel
  try {
    Invoke-WebRequest -Uri $map[$rel] -OutFile $out -UseBasicParsing -TimeoutSec 120
    Write-Output ("OK   " + $rel)
  } catch {
    Write-Output ("FAIL " + $rel + " : " + $_.Exception.Message)
  }
}
