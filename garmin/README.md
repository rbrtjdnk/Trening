# Tréning pre Garmin hodinky

- **START** spustí silový tréning. Ďalšie **START** ho zastaví a ponúkne Uložiť / Pokračovať / Zahodiť.
- Žiadne série, kolá ani prestávky. Tlačidlo Späť ani dotyk počas tréningu nič nespravia.
- Uložený tréning sa zobrazí v Garmin Connect ako silový tréning.
- Pri otvorení a po uložení tréningu appka pošle do súkromného repozitára kalórie a kroky za posledné dni a súhrn tréningu. Naspäť si načíta dnešný súčet z appky Jedlo.

## Inštalácia
1. Na https://apps.garmin.com/developer sa prihlás Garmin účtom a nahraj súbor `.iq` s voľbou **Beta App** (vidíš ju iba ty).
2. Na stránke appky v tom istom webe zvoľ svoje hodinky a stiahni ju do nich. Nainštaluje sa pri synchronizácii s telefónom.
3. V telefóne v appke Connect IQ (alebo v Garmin Express na počítači) otvor nastavenia appky a vlož prístupový kľúč: fine-grained token iba pre `Trening-data` s právom *Contents: Read and write*.

Bez kľúča tréningy fungujú a ukladajú sa do Garmin Connect, iba sa neprenášajú do appky Jedlo.
Kľúč nikdy nedávaj do tohto repozitára, je verejný.
