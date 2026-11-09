# Normálalak-gyakorló

Online gyakorlóoldal a normálalakú számokhoz, véletlenszerűen generált feladatokkal, három nehézségi szinttel.

- átalakítás normálalakba (egész és tizedes számok, nem normálalakú `a·10^k` alakok)
- szorzás, osztás
- összeadás, kivonás
- vegyes mód

**Lépésenkénti mód:**

- *Normálalakra hozás:* a diák kiválasztja, merre és hány hellyel mozdul a tizedesvessző, aztán beírja az új kitevőt (beállítható, hogy a mantisszát is ő írja be).
- *Szorzás, osztás:* a program csoportosít, a diák kiszámolja a mantisszák szorzatát/hányadosát és a 10-hatvány kitevőjét, majd szükség esetén normálalakra hoz.
- *Összeadás, kivonás:* a diák kiválasztja a közös kitevőt, átírja az egyik tagot, a program kiemel, a diák összevonja a mantisszákat, majd normálalakra hoz.

A program a tipikus hibákat külön jelzi (például fordított irányban változott kitevő). Van segítség és megoldás megmutatása.

**Csak eredmény mód:** a mantisszát és a kitevőt kell beírni; utána megjelenik a teljes levezetés.

Minden számolás pontos tizedes aritmetikával történik (kerekítés nélkül). Az oldal egyetlen önálló fájl (`index.html`), build nélkül működik; az eredmények a böngésző `localStorage`-ában maradnak meg.

## Ellenőrzés

    node tests/verify.js
