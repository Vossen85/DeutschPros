# Die DeutschPros

DaZ-Lern- und Testplattform mit einer gemeinsamen Lehrkräfteoberfläche.

## Erster Entwicklungsstand
- Lehrkräfte registrieren sich mit einer E-Mail-Adresse und werden durch eine Administratorin freigeschaltet.
- Kurs- und Schülerverwaltung, einmalige sichere Zugangscodes, druckbare Zugangskarten.
- Vokabellisten per CSV/Text importieren, bearbeiten, löschen und zuweisen.
- Individuelle sowie gemeinsame Lernaufträge mit Zeit, Inhalt und Modus.
- Testvorlagen und individuelle Schüler-Testzuweisungen.
- Vorschau mit fiktiven Daten; echte Daten bleiben in Supabase.

Die Schüler-App einschließlich Anmeldung, QR-Testdurchführung, automatischer Korrektur, Übungszeitmessung, PDF-Import und Haustierspiel folgt separat. QR-Zugangskarten enthalten aktuell eine Schülerkennung, jedoch noch keinen nutzbaren Schüler-App-Link.

## Installation
GitHub Pages aus dem Branch `main`, Ordner `/ (root)`, veröffentlichen. Die Anmeldung nutzt Supabase Auth. Die Migration `supabase/001_initial.sql` wurde für das dedizierte DeutschPros-Projekt ausgeführt; die erste Administratorin wird nach Registrierung und Prüfung im Backend freigeschaltet. Die Auth-Weiterleitungs-URL muss auf die veröffentlichte Website eingestellt werden.

Sicherheitsmodell: RLS in allen Tabellen, keine anonymen Lesezugriffe, Zugriff nur für freigeschaltete Lehrkräfte. Schülerzugangscodes werden gehasht, die unverhashte Ausgabe erfolgt einmalig bei der Erstellung. Der Browser enthält ausschließlich den öffentlichen Supabase-Publishable-Key.

Noch nicht für echte Schülerdaten freigegeben. Vor der schulischen Inbetriebnahme sind Nutzungsrechte, Datenschutz, Auth-Funktion, Zugangsfreigabe sowie die gesamte Schüler-Teststrecke zu prüfen.
