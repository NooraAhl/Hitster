```php
<?php
require "phpqrcode/qrlib.php";
$tracks = require "tracks.php";

// Luo kansio qrcodes/ jos sitä ei ole
if (!file_exists("qrcodes")) {
    mkdir("qrcodes", 0755, true);
}

// Käy läpi kaikki tracks.php:sta löytyvät biisit
foreach ($tracks as $id => $link) {

    // Uusi osoite, johon QR-koodi osoittaa
    $url = "https://hitster-2qx.pages.dev/?id=" . $id;

    // Tiedoston nimi qrcodes-kansioon
    $filename = "qrcodes/$id.png";

    // Luo QR-koodi vain jos sitä ei ole jo olemassa
    if (!file_exists($filename)) {
        QRcode::png($url, $filename, QR_ECLEVEL_L, 5);
        echo "QR-koodi luotu ID $id: <a href='$filename'>$filename</a><br>";
    } else {
        echo "QR-koodi ID $id on jo olemassa.<br>";
    }
}
```
