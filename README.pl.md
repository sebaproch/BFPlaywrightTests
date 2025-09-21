# BF Playwright Testy

Przeczytaj w innym języku: [English](README.md)

## Opis

Projekt zawiera testy automatyczne napisane w [Playwright](https://playwright.dev/) z wykorzystaniem TypeScript.  
Obejmuje dwa główne obszary:

- **Testy E2E Saucedemo** – testy end-to-end dotyczą procesu zakupowego oraz usuwania produktu z koszyka
- **Testy API JSONPlaceholder** – testy funkcjonalne dotyczą publicznego REST API

## Struktura projektu

BenefitPlaywrightTests/  
├── data/ # Dane testowe  
├── enums/ # Enumy  
├── pages/ # Klasy w podejściu Page Object Model  
├── tests/ # E2E + API  
├── utils/ # Funkcje pomocowe  
├── package.json  
└── playwright.config.ts

## Skrypty

Uruchom wszystkie testy:  
 npx playwright test

Uruchom testy w trybie UI:  
 npx playwright test --ui

Uruchom tylko testy API:  
 npx playwright test tests/api.spec.ts  

Uruchom tylko testy E2E:  
 npx playwright test tests/ui.spec.ts  

Lintowanie kodu:  
 npm run lint

# Przykładowe testy

E2E:  
Poprawne złożenie zamówienia w aplikacji Saucedemo  
Usunięcie produktu z koszyka

API:  
Testy API dla metod GET, POST, PUT, PATCH i DELETE na endpointach /posts oraz /comments

 GET /posts    
 GET /posts/1  
 GET /posts/1/comments  
 GET /comments?postId=1  
 POST /posts  
 PUT /posts/1  
 PATCH /posts/1  
 DELETE /posts/1

Wymagania  
Node.js 18+  
npm lub yarn  
Playwright 1.45+

# Instalacja

Skopiuj repozytorium

```
git clone <reposytorium-url>
cd <projekt folder nazwa>
```

Instalacja zaleźności:  
npm install

Instalacja przeglądarek Olaywright  
npx playwright install

Licencja  
Projekt ten ma wyłącznie charakter edukacyjny i testowy.
