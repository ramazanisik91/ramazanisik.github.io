# ramazanisik.github.io

Samba Active Directory Domain Controller Setup (ankara.local)
Dieses Repository dokumentiert die Einrichtung eines Samba Active Directory Domain Controllers (AD DC) unter Ubuntu Server, inklusive Passwortrichtlinien, Benutzer-/Gruppenverwaltung und Fernzugriff via Tailscale für Windows-Clients.

⚠️ Sicherheitshinweis: Alle IP-Adressen, Domainnamen und Passwörter in diesem Dokument sind Beispielwerte aus einer Testumgebung. Ersetze sie durch eigene Werte und veröffentliche niemals echte Zugangsdaten oder interne IP-Adressen in einem öffentlichen Repository.

Inhaltsverzeichnis
Voraussetzungen

Samba AD DC Provisionierung

Dienst aktivieren und starten

DNS-Konfiguration

Verifizierung

Passwortrichtlinien

Benutzer, Gruppen und OUs

Fernzugriff mit Tailscale

Windows-Client zur Domain hinzufügen

Bekannte Probleme

Repository-Struktur (Vorschlag)

Mitwirkende / Zugriffsverwaltung

Voraussetzungen
Ubuntu Server (getestet mit Samba 4.x)

Root- bzw. sudo-Zugriff

Statische lokale IP-Adresse für den Domain Controller (Beispiel: 192.168.1.4)

Samba-Pakete (samba, samba-tool) installiert

Samba AD DC Provisionierung
Vor der Neuprovisionierung wird eine bestehende Samba-Installation vollständig zurückgesetzt:

bash
sudo systemctl stop samba-ad-dc
sudo systemctl stop smbd nmbd winbind 2>/dev/null || true
sudo rm -rf /var/lib/samba/*
sudo rm -rf /var/cache/samba/*
sudo rm -f /etc/samba/smb.conf
sudo rm -f /etc/samba/smb.conf.backup
Hostname setzen:

bash
sudo hostnamectl set-hostname dc1.ankara.local
In /etc/hosts ergänzen:

text
192.168.1.4    dc1.ankara.loca
