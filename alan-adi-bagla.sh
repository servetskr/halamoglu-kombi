#!/usr/bin/env bash
# halamoglukombi.com'u GitHub Pages'e bağlar. DNS kayıtları girildikten SONRA çalıştırın.
set -euo pipefail
DOMAIN=halamoglukombi.com
REPO=servetskr/halamoglu-kombi
cd "$(dirname "$0")"

echo "1) DNS kontrolü"
A=$(dig +short "$DOMAIN" A | sort | tr '\n' ' ')
echo "   A kayıtları: ${A:-yok}"
for ip in 185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153; do
  echo "$A" | grep -q "$ip" || { echo "   EKSİK: $ip — DNS henüz yayılmamış ya da kayıt eksik."; exit 1; }
done
echo "   www → $(dig +short www.$DOMAIN CNAME)"

echo "2) GitHub Pages özel alan adı"
echo "$DOMAIN" > CNAME
git add CNAME && git commit -qm "Özel alan adı: $DOMAIN" && git push -q || true
gh api -X PUT "repos/$REPO/pages" -f cname="$DOMAIN" >/dev/null

echo "3) SSL sertifikası bekleniyor (en fazla ~30 dk)"
for i in $(seq 1 60); do
  st=$(gh api "repos/$REPO/pages" --jq '.https_certificate.state // "bekliyor"')
  echo "   durum: $st"; [ "$st" = "approved" ] && break; sleep 30
done
gh api -X PUT "repos/$REPO/pages" -F https_enforced=true >/dev/null && echo "4) HTTPS zorunlu yapıldı."
curl -sI "https://$DOMAIN" | head -1
