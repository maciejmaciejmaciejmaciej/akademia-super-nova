# WordPress i WooCommerce: szybkie operacje bez gehenny

Ten dokument zapisuje docelowy workflow dla prostych zmian operacyjnych w WordPressie i WooCommerce na tym kliencie.

## Zasada glowna

Jesli uzytkownik podaje konkretna zmiane w WordPressie lub WooCommerce, wykonujesz ja od razu jedna komenda albo krotkim skryptem.

Nie robisz najpierw rozbudowanego researchu, jesli nie jest potrzebny do unikniecia realnej pomylki.

Pytasz tylko wtedy, gdy brakuje jednej krytycznej informacji, bez ktorej mozna zmienic zly obiekt.

## Potwierdzone polaczenie dla tego klienta

- SSH host: `dohawww.ssh.dhosting.pl`
- SSH user: `dohawww`
- Klucz lokalny: `./id_rsa`
- Logowanie kluczem bez hasla: aktywne
- Nowy root WordPressa: `/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html`

## Zasada wykonawcza

Dla prostych zmian WordPress/WooCommerce uzywaj od razu komend w stylu:

```powershell
ssh -o BatchMode=yes -o PreferredAuthentications=publickey -i ./id_rsa dohawww@dohawww.ssh.dhosting.pl "php83 /usr/local/bin/wp-cli.phar --allow-root --path='/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html' ..."
```

To eliminuje prompt hasla i skraca zmiane do jednego kroku.

## Gotowe wzorce

### 1. Zmiana opcji WooCommerce

```powershell
ssh -o BatchMode=yes -o PreferredAuthentications=publickey -i ./id_rsa dohawww@dohawww.ssh.dhosting.pl "php83 /usr/local/bin/wp-cli.phar --allow-root --path='/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html' option update woocommerce_currency 'PLN'"
```

### 2. Odczyt opcji WooCommerce

```powershell
ssh -o BatchMode=yes -o PreferredAuthentications=publickey -i ./id_rsa dohawww@dohawww.ssh.dhosting.pl "php83 /usr/local/bin/wp-cli.phar --allow-root --path='/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html' option get woocommerce_currency"
```

### 3. Zmiana tytulu wpisu lub strony

```powershell
ssh -o BatchMode=yes -o PreferredAuthentications=publickey -i ./id_rsa dohawww@dohawww.ssh.dhosting.pl "php83 /usr/local/bin/wp-cli.phar --allow-root --path='/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html' post update 123 --post_title='Nowy tytul'"
```

### 4. Szybka zmiana kilku ustawien sklepu naraz

```powershell
ssh -o BatchMode=yes -o PreferredAuthentications=publickey -i ./id_rsa dohawww@dohawww.ssh.dhosting.pl "php83 /usr/local/bin/wp-cli.phar --allow-root --path='/home/klient.dhosting.pl/dohawww/v3.thebestfood.pl-if7v/public_html' eval 'update_option(\"woocommerce_store_postcode\", \"61-838\"); update_option(\"woocommerce_default_country\", \"PL\"); echo get_option(\"woocommerce_store_postcode\") . PHP_EOL; echo get_option(\"woocommerce_default_country\") . PHP_EOL;'"
```

## Polskie znaki

Jesli terminal PowerShell lub SSH psuje UTF-8 dla polskich znakow, nie wpisuj wartosci z polskimi znakami bezposrednio do komendy `option update`.

W takim przypadku uzyj `wp eval` i zapisz wartosc jako surowe bajty UTF-8, np. przez `pack("H*", ...)`.

## Czego nie robic przy prostych zmianach

- nie otwieraj interaktywnego SSH, jesli wystarczy jedna komenda
- nie szukaj po repo, jesli uzytkownik podal konkretna wartosc i konkretny cel zmiany
- nie rozbijaj prostej operacji na wiele krokow, jesli da sie ja zamknac jednym `wp-cli`
- nie zgaduj starego lub nowego rootu, jesli jest juz potwierdzony w konfiguracji klienta

## Kiedy wolno zwolnic i doprecyzowac

Zweryfikuj dodatkowy kontekst tylko wtedy, gdy bez tego mozna:

- zmienic zly wpis, produkt albo strone
- nadpisac niewlasciwy sklep lub niewlasciwe srodowisko
- ruszyc ustawienie, ktore nie jest zwykla opcja WordPressa lub WooCommerce

W kazdej innej sytuacji preferowany tryb pracy to: jedno polecenie, jedna walidacja, koniec.