# Utvärdering av AI-verktygen (labb v.49)

*Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?*

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR | Punkt ur kommentaren (kort) | Träff / miss / oavgjord | Varför |
|---|---|---|---|
| A · Redigera anteckningar | `PUT /:id/notes` inloggad användare kan redigera det de inte äger  | Träff | Enda check är att användaren är inloggad. Ingen check att de äger de som de vill ändra på |
| A · Redigera anteckningar | v-html med tour.notes ger lagrad XSS | Träff | vue docs varnar om detta också, vi gör ingen sanitizing någonstans |
| A · Redigera anteckningar | notes från req.body valideras inte | Träff | det finns ingen validerings kod |
| A · Redigera anteckningar | client `put` kontrollerar inte `res.ok` | Träff | det stämmer men `del` och `post` gör inte det heller, åtgärd kan kräva större refaktorering av api.ts |
| A · Redigera anteckningar | `draft` sätts först efter foton hämtats  | Träff | om det blir fel vid foto hämtning så sätts aldrig draft, det är ett problem |
| A · Redigera anteckningar | `saved` återställs aldrig | Träff | `saved` sätts endast till `false` när den skapas |
| A · Redigera anteckningar | form saknar vikgtiga accessabilitets saker  | Träff | alla form elements behöver label. kan själv inte säga hur aria=live och role=status fungerar. |
| B · Total och sortering | array sorteras på plats istället för kopia | Träff | vi ska returnera ny array så toSorted borde användas. |
| B · Total och sortering | sorterings knapp kan inte fokuseras av tangentbord | Träff | behövs för a11y |

**Det vi hittade i PR B som modellen inte tog upp:**

Jag hittade inget.

## 2. Testgenereringen

| | Antal tester | Gröna | Röda |
|---|---|---|---|
| Skrivna ur koden (`duration.ai.test.ts`) | 21 | 21 | 0 |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen | 24 | 17 | 7 |
| Skrivna ur specen, efter lagningen | 24 | 24 | 0 |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**
test som kolla at en vandring på exakt 15km skulle få rast var rött.
Koden använde `>` istället för `>=`
```ts
// fel
if (lengthKm > LONG_TOUR_KM)
// rätt
if (lengthKm >= LONG_TOUR_KM)
```
**Ett genererat test vi strök eller skrev om, och varför:**

inget. de skrivna utan spec får tas bort nu.
## 3. Felanalysen

| | |
|---|---|
| Jobbet som blev rött | Kvalitet |
| Modellens förklaring, i en mening | codegen saknar fält `distanceM` på Tour typen men klienten använder den. |
| Stämde den? | Ja, vi tog bort `distanceM`  |
| Det vi behövde veta som inte stod i loggen | vad som skapade felet. modellen gissar på att det antingen var ett nytt fält som klienten frågar efter eller att den fanns i schemat och döpts om eller tagits bort. |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
|---|---|---|
| fält döptes om i schema men inte i klient | granskaren hittade det och föreslog fix | |

**Varför hittade, eller missade, modellen det?**
PR-check modellen hittade det, den kan se hela koden.
Felchecks modellen kunde bara gissa vad problemet var. den kunde inte se källkoden.
