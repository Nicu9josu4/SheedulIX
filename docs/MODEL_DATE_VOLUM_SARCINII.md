# Model de date – „Volumul sarcinii didactice” (Excel DIIS)

Sursă analizată: `Vol_Sarcinii_DIST 25.08.2026.xlsm` (catedra DIIS, UTM/FCIM, a.u. 2026-2027).
Macrourile nu au fost rulate. Analiza a fost făcută doar pe date și formule.

## 1. Fluxul de date din fișier

```
Check! (Table8: grupe + nr. studenți + limbă)  ──┐
Check! (norme pe funcție, licență/master)        │ lookup
                                                 ▼
Volum DIIS licență / master  ──► Working Prime (Table30, 413 rânduri, 58 cadre)
   (planul de ore pe disciplină × grupă)          │ pivot
                                                  ▼
                              __All__ / Verificare unități (total pe cadru, „Unități”)
                              Detaliu1/Detail2, __One__ (drill-down pe cadru)
                              anexa 3-Distribuire (formular oficial, sem. toamnă/primăvară)
```

Foile „Volum DIIS …” sunt **planul** (ce ore există pe disciplină și grupă). „Working Prime” este **repartizarea**
(același rând cu numele cadrului adăugat). Pivoturile sunt doar rapoarte.

## 2. Entități extrase

### 2.1 Grupă (`Check!`, Table8, F18:H164)
| Câmp | Tip | Observații |
|---|---|---|
| Cod grupă | text | ex. `AI-261`, `R-261`. Valori cu spații finale (`AI-263  `). |
| Număr studenți | int | |
| Limbă | text | `ro`, `ru`, `eng` |

Există trei tabele separate (Table8, Table9, Table911): `Grupe zi`, plus alte două formațiuni (probabil frecvență redusă și master).

### 2.2 Normă pe funcție (`Check!`, B2:D9)
| Funcție | Licență | Master |
|---|---|---|
| Asistent universitar | 650 | 415 |
| Lector universitar | 625 | 400 |
| Conferențiar | 575 | 360 |
| Profesor universitar | 530 | 300 |
| Media | 595 | 368.75 |

Lector superior nu are normă completată. Normele sunt în ore convenționale pe an.

### 2.3 Rând de repartizare (`Working Prime`, Table30)
Un rând înseamnă o combinație cadru × disciplină × grupă.

| Coloană Excel | Câmp logic | Tip | Mod de calcul |
|---|---|---|---|
| B | Nume, prenume | text | |
| C | Postul | text | ex. `asist. univ.`, `conf. univ. dr.` |
| D | Adițional | text | |
| E / F | Unități master / licență | decimal | `= Total convențional / normă` (vezi mai jos) |
| G | Unitatea de curs | text | |
| H | Coeficientul disciplinei | decimal | `1.4` la licență |
| I | Forma de instruire | text | `zi`, `f/r`, `fr` |
| J | Limba de instruire | text | `ro`, `ru`, `eng` |
| K | Anul/semestrul | text | `I-1`, `II-3`, `III-6` (an-semestru) |
| L | Grupa | text | cheie către Grupă |
| M | Nr. grupe | int | |
| N | Nr. subgrupe | int | `=IF(studenți>30, IF(studenți>34,3,2), 1)` |
| O | Nr. studenți | int | căutat în Grupă după cod |
| P / Q / R | Prelegeri sap / real / conv | decimal | `real = P × 15`, `conv = real × H` |
| S / T / U | Practici sap / real / conv | decimal | `real = 15 × S`, `conv = real × 1.2` |
| V / W | Laborator sap / total | decimal | |
| X | Consultații examen | decimal | `= M × 2` |
| Y | Conducerea stagiilor | decimal | |
| Z | Total auditoriale | decimal | `= Q + T + W + X + Y` |
| AA–AD | Practică, proiecte, ghidare | decimal | |
| AE | Evaluări curente | decimal | `= M × 4` |
| AF | Examen | decimal | în „Working Prime” e valoare introdusă manual; în foaia de licență formula e `studenți × 0.5` |
| AG / AH | CEL PT / PL | decimal | comisii de examen licență |
| AI | Total neauditoriale | decimal | `= SUM(AA:AH)` |
| AJ | Total ore reale | decimal | `= Z + AI` |
| AK | Total convențional | decimal | `= R + U + W + X + Y + AA + … + AH` |

Formula pentru unități (`F`): `AK / normă_funcție`, unde norma se alege din `Check!` după funcție (`SEARCH("lector univ.", C)` etc.). Masterul are o normă separată.

Coloanele AL–BI din Table30 nu au fost analizate.

### 2.4 Formular oficial (`anexa 3-Distribuire`)
Aceeași repartizare, în formă tipărită: cadru + funcție + grad, disciplină, formă de studii, serie/grupă, nr. studenți,
**semestrul de toamnă** și **semestrul de primăvară** în blocuri separate, plus **total ore pe anul de studii**.
Antet: Aprobat (prim-prorector) / Coordonat (decan).

### 2.5 Foi auxiliare
- `__All__`, `Verificare unitati`: pivot pe cadru, cu `Total real`, `Total convențional`, `Unități`, `Unități licență`, `Unități master`.
- `Foaie3`, `Sheet3` (Table5–Table13): liste cu nume, funcție și un marcaj (`t`, `ci`), probabil statut (titular / cumul intern). `Foaie3` are `#REF!` (referință ruptă).
- `__Extrs__`, `__Extras fr__`: extrase-formular din a.u. 2020-2021, rămase din versiuni vechi.

## 3. Relații

```
Funcție ──1:N── Cadru didactic ──1:N── Repartizare ──N:1── Grupă
                                           │ N:1
                                           ▼
                                      Disciplină (unitate de curs)
Repartizare: (an universitar, semestru, formă, limbă, tip activitate, ore sap/real/conv)
Normă (an universitar, funcție, ciclu licență|master) ── folosită pentru „unități”
```

Nu există un cod stabil de disciplină și nici un identificator de cadru. Legăturile se fac prin text (nume, titlu, cod grupă), ceea ce provoacă probleme (vezi §5).

## 4. Corespondență cu modelul SchedulIX

| Excel | SchedulIX (`APL/Models`) | Situație |
|---|---|---|
| Cadru didactic | `Person` + `DepartmentEmployment` + `ProfessorProfile` | există |
| Postul | `DepartmentEmployment.Position` | există (text liber) |
| Normă pe funcție | `PositionNorm` (`BaseNormHours`, `MinHours`, `MaxHours`) | există, **fără ciclu licență/master** |
| Coeficienți (1.4, 1.2) | `ConversionCoefficient` pe `ActivityType` | există; coeficientul pe disciplină (H) nu are loc |
| Model pe an | `WorkloadModel` (an, status) | există |
| Grupă | `Group` (`Code`, `StudentCount`, `LanguageId`, `YearOfStudy`) | există |
| Subgrupe | `Subgroup` | există; în Excel sunt calculate (`>30`, `>34`) |
| Disciplină | `Subject` + `CurriculumSubject` (ore curs/seminar/lab pe semestru) | există |
| Repartizare | `TeachingAssignment` (profesor, disciplină, grupă, subgrupă, tip activitate, ore, semestru, an) | există |
| Limbă | `Language` | există |
| Forma de instruire (`zi`, `f/r`) | — | **lipsește** |
| Ciclu (licență/master) | `StudyProgram`? | de verificat |
| Ore reale vs convenționale | `Hours` + `ConversionCoefficient` | calcul de făcut în `WorkloadService` |
| Activități neauditoriale (consultații, evaluări, examen, CEL, ghidare, conducere practică/proiecte) | `ActivityType` are doar `Lecture`, `Seminar`, `Laboratory` | **lipsesc** |
| Unități (normă realizată) | — | de calculat |
| Semestru toamnă/primăvară | `TeachingAssignment.Semester` | există |

### Lipsuri principale în SchedulIX
1. **Tipuri de activitate neauditoriale** (consultații, evaluări curente, examen, CEL PT/PL, conducere practică/proiecte, ghidare).
   Există doar în Excel și intră în totalul convențional (evaluări, examen, consultații etc.).
2. **Forma de instruire** (zi / frecvență redusă) pe grupă sau pe repartizare.
3. **Ciclul de studii** pe normă (licență vs master).
4. **Reguli de calcul parametrizate** (pragurile de subgrupe 30/34, 15 săptămâni, 2 ore consultații pe grupă, 4 ore evaluări pe grupă,
   0,5 ore examen pe student). În Excel sunt scrise în formule, nu în date.

## 5. Probleme de calitate a datelor în fișier

- **Funcții scrise diferit:** `asist. univ.` cu și fără spațiu final (223 + 45 rânduri), `lect. univ. dr.` vs `lector univ. dr.`.
- **Limbi inconsistente:** `ro`/`RO`, `ru`/`RU`, `eng`/`en`.
- **Forme inconsistente:** `f/r` vs `fr`.
- **Cod grupă cu spații** (`AI-263  `), ceea ce poate rupe `MATCH`.
- **5 rânduri fără funcție, limbă sau formă** (rânduri goale sau incomplete).
- **Denumiri de disciplină diferite pentru aceeași disciplină** (diacritice: „vedere artificiala” / „artificială”).
- **Valori introduse manual în loc de formule** (ex. `AF18 = 77.5`), greu de verificat.
- **`#REF!`** în `Foaie3`; antet vechi (a.u. 2024-2025) în `Working Prime`.
- Pragul de normă lipsește pentru „lector superior”.

## 6. Recomandări pentru import
1. Normalizează funcția, limba și forma printr-un dicționar înainte de import (`ImportService`).
2. Identifică cadrul după nume normalizat, nu după text brut, și raportează cazurile ambigue.
3. Importă din „Working Prime” (repartizarea), nu din pivoturi.
4. Stochează ore reale; calculează convenționalul cu coeficienții din `WorkloadModel`.
5. Adaugă tipuri de activitate neauditoriale și ciclul de studii în `PositionNorm` înainte de a replica formulele.
