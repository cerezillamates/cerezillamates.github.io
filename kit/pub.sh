#!/bin/bash
# pub.sh "mensaje" : une a main lo que hay y comprueba la web. Si otra conversación publica a la vez, lo vuelve a intentar.
cd /home/claude/cerezillamates.github.io; R=repos/cerezillamates/cerezillamates.github.io; git add -A; git commit -qm "$1"
for i in 1 2 3 4; do
  B=claude/4eso-1bach-$(date +%s); git fetch -q origin main && git rebase -q origin/main || { echo REBASE; exit 1; }
  git push -q origin HEAD:refs/heads/$B 2>/dev/null; N=$(gh api $R/pulls -f title="$1" -f head=$B -f base=main -f body="Cambios en ESO y 1.º Bachillerato." --jq .number)
  if gh api -X PUT $R/pulls/$N/merge -f merge_method=squash --jq .message 2>/dev/null | grep -i "merged"; then git fetch -q origin main; git reset -q --hard origin/main; git log --oneline -1; exit 0; fi
  sleep 6; if gh api -X PUT $R/pulls/$N/merge -f merge_method=squash --jq .message 2>/dev/null | grep -i "merged"; then git fetch -q origin main; git reset -q --hard origin/main; git log --oneline -1; exit 0; fi
  echo "intento $i sin unir (n.º $N)"; gh api -X PATCH $R/pulls/$N -f state=closed --jq .state; sleep 4
done; echo "SIN PUBLICAR: los cambios siguen en esta rama"; exit 1
