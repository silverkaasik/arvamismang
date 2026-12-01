# Arva ära number

Terminalis mängitav arvamismäng. Arvuti valib juhusliku arvu ühest mängija valitud maksimumarvuni ning mängija püüab selle ära arvata.

## Mängu funktsioonid

- Mäng küsib mängija nime.
- Mängija valib maksimumarvu vahemikus 2–1 000 000.
- Arvuti valib juhusliku arvu ühest maksimumarvuni.
- Mäng annab vale pakkumise järel vihje „Suurem!” või „Väiksem!”.
- Skoor algab 10 punktist ja väheneb iga vale pakkumisega ühe võrra.
- Õige vastuse järel salvestatakse nimi ja tulemus faili `edetabel.json` ning näidatakse kümmet parimat tulemust.

## Käivitamine

Paigalda [Bun](https://bun.sh), ava terminal selles kaustas ja käivita:

```powershell
bun mang.js
```

Edetabeli fail tekib mängu esimesel lõpetamisel samasse töökataloogi.
