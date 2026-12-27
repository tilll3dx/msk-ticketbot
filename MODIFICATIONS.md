# Änderungen im GM-Fork

Dieser Fork basiert auf [MSK-Scripts/discord_ticketbot](https://github.com/MSK-Scripts/discord_ticketbot)
(Lizenz: AGPL-3.0) und wird von der Community **German Multiverse**
(germanchat.site) selbst gehostet und gepflegt.

**Modifiziert durch German Multiverse — Dezember 2026.**

## Wesentliche Änderungen gegenüber dem Original

- **Selbst gehostete Transcript-Links:** Ticket-Transcripts werden lokal
  gespeichert und als anklickbarer Link ausgeliefert (statt als externer
  Upload bzw. Datei-Anhang). Neues Modul `src/utils/localTranscript.js` plus
  Hook in `src/utils/ticketActions.js`, gesteuert über die Umgebungsvariablen
  `TRANSCRIPT_PUBLIC_URL` / `TRANSCRIPT_DIR`.

- **Channel-Topic abschaltbar:** Der Ticket-Status wird nicht mehr automatisch
  ins Channel-Topic geschrieben (umgeht Discords Topic-Rate-Limit). Steuerung
  per Umgebungsvariable `TOPIC_STATUS_ENABLED` (Standard: aus). Der zugehörige
  Hinweis bei Claim/Unclaim wurde entfernt.

- **Statistik „Zeit bis Claim":** Zusätzliche Dashboard-Kachel mit der
  durchschnittlichen Zeit vom Öffnen eines Tickets bis zur Übernahme (Claim).

- **Statistik zurücksetzen:** Owner-only-Knopf im Dashboard, der alle Tickets,
  Bewertungen und Notizen löscht und den Ticket-Zähler zurücksetzt
  (Blacklist, Panels und Rechte bleiben erhalten).

- **Ticket-Typen sortierbar:** ↑/↓-Knöpfe im Konfigurations-Editor zum
  Umordnen der Ticket-Typen (bestimmt die Reihenfolge im Panel).

- **Quellcode-Link:** „Quellcode (AGPL)"-Link im Dashboard, der auf dieses
  Repository verweist (erfüllt AGPL §13 für die Netzwerk-Nutzung des Dashboards).

## Hinweis zur Lizenz

Der ursprüngliche Copyright-Vermerk und die AGPL-3.0-Lizenz von MSK Scripts
bleiben vollständig erhalten. Die Zugangsdaten (`.env` mit Bot-Token,
Session- und OAuth-Secret) sind **nicht** Teil dieses Repositories.
