# tools/sunucu.py — yerel önizleme sunucusu.
# Canlıdaki yapıyı taklit eder: kaankirsan.github.io/  -> portföy deposu
#                                kaankirsan.github.io/fabrika/ -> Sanal Fabrika deposu
# Çalıştır:  python tools/sunucu.py   ->  http://localhost:8765/
import http.server, os, socketserver, sys, webbrowser
from urllib.parse import unquote, urlsplit

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FABRIKA = os.path.join(os.path.dirname(KOK), "Sanal Fabrika (web + Quest uygulaması)")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765


class Isleyici(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".mjs": "text/javascript", ".woff2": "font/woff2"}

    def translate_path(self, path):
        yol = unquote(urlsplit(path).path)
        if yol == "/fabrika" or yol.startswith("/fabrika/"):
            taban, yol = FABRIKA, yol[len("/fabrika"):]
        else:
            taban = KOK
        # Windows'ta "\" ve "C:" de yol ayırır: bunları içeren parçalar reddedilir, sonuç tabanın içinde olmalı
        parcalar = [p for p in yol.split("/") if p not in ("", ".", "..")]
        if any("\\" in p or ":" in p for p in parcalar):
            return os.path.join(taban, "__yok__")
        tam = os.path.realpath(os.path.join(taban, *parcalar))
        kok = os.path.realpath(taban)
        if tam != kok and not tam.startswith(kok + os.sep):
            return os.path.join(taban, "__yok__")
        return tam

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    if not os.path.isdir(FABRIKA):
        print("UYARI: Sanal Fabrika klasörü bulunamadı:", FABRIKA)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Isleyici) as s:
        url = f"http://localhost:{PORT}/"
        print("Prototip:", url, "(kapatmak için Ctrl+C)")
        if "--acma" not in sys.argv:
            webbrowser.open(url)
        s.serve_forever()
