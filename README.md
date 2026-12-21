# Pocket Perks Stamp Pass

Firma are numele Retentio si este o firm aspecializata in carduri digitale de loaialitate unde se pot pune stampuri pe cardul digital si la o anumita suma de stampile sa primeasca o reducere sau un produs gratis dat de catre restaurant sau compani/firma 

Partea de branding a firmei Retentio este:

* Culorii (Monocromic)
* Desing Modern
* UI/UX (shadcn/ui , Tailwind)


deci uite asa trebuie sa fie el alcatuit

7 pagini

Home Pageul
Price Pageul (care preturile pot fi schimbate din Dashboardul Retentio la fel si ce ofera)
About Pageul (Impressum)
Contact Page ul
Dashboardul Retentio
Dashboardul Patronului Firmei
Zona celui ce pune punctele (Barista,Chelner,Receptie etc)
Clientului (apple google wallet)

Dashboard-ul Retentio

* Creaza Conturi pentru firme
* Modifica Conturi (Slotul de angajati si cate promotii poate crea )
* Sterge Conturi
* Schimba Preturile (planurile etc)
* Vede Magazinele la nivel Global (Harta)
* Modifica ce pagini sa fie vazute sau nu de exemplu daca sa se vada in navnbar pagina cu preturi sau nu 


Dashboard-ul Patronului Firmei

* Creaza Mini Conturi (Barista,Chelner,Receptie etc)
* Are pagina cu Analytics sa vada cati clienti a avut in ultimul timp cati au mai trecut pragul care nu a mai venit de ceva vreme etc 
* Poate crea Promotii/Reduceri


Zona celui ce da punctele (Barista,Chelner,Receptie etc)
* Scaneaza codul QR 
* Adauga puncte clientului care vine 
* Vede cate puncte are Clientul 
* Vede de cate ori o venit clientul la magazin/restaurant etc


Clientul 

* In mare parte clientul va avea un card pe Google Wallet sau pe Apple Wallet 


Partea de securitate a aplicatiei:

Mini Conturi (Barista,Chelner,Receptie etc):
Aceste conturi sunt inregistrate doar pe un singur dispozitiv cu un HWID si DigitalFingerprint astfel incat sa nu se poata loga de pe alt telefon sa dea alcineva punctaje altora decat (Barista,Chelner,Receptie etc) fami in asa fel ca acesta sa primeasca link sau un qr code creat de catre patronul Firmei

Patronul Firmei se va putea inregistra in dashboard prin email/parola 

Logare in Dashboard-ul Retentio: Email si Parola

Linkurile pentru crearea Mini Contului sa expire in caz ca nu sunt folosite 
fa in caz ca linkul e deschis intr-un browser din interiorul whatsapp instsagram sau alte aplicati sa ii zica sa intre pe browserul default precum Safari / Google / Chrome etc

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/78579b5f-9979-466a-8ddf-f24a987d105a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
