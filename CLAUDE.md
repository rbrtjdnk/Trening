# Pokyny k repozitáru

- `index.html` je tréningový denník. `jedlo/` je appka Fitness, ktorá ho zobrazuje v záložke Tréning.
- **Týždenné plány** sa pridávajú do `window.SEED.workouts` v `index.html` (id `w-plan-RRRRMMDD-poradie`).
- **Cviky v plánoch sa majú pravidelne obmieňať.** Robí to appka sama pri načítaní plánu: funkcia `rotatePlans()` a skupiny rovnocenných cvikov v poli `ROT`.
  Hlavné cviky sa menia každé 4 týždne, ostatné každé 2. Plán preto môže vychádzať zo stále rovnakého základu, obmieňať ho ručne netreba.
- V zálohe sú cviky už obmenené, pole `was` hovorí, ktorý cvik bol nahradený. Váhu pre nový plán ber z posledného záznamu toho istého cviku.
- Nový cvik pridaj do `window.SEED.custom`. Ak sa má striedať, zaraď ho aj do `ROT` (každý cvik len do jednej skupiny).
