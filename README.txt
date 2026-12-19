DAHIYA TOUR AND TRAVEL — website + installable app (PWA)

1. PHONE NUMBER: run  python3 set_phone.py YOUR10DIGITNUMBER  (placeholder is 99999 99999).
2. UPLOAD all files to your hosting (HTTPS needed for "install app" to work). Keep the folder structure.
3. RATES: edit in app.js (const D = ... "routes" and "cars") and in the matching .html pages. 0 means "On call".
4. After any change, raise VERSION in sw.js (e.g. dt-v1.0.1) so customers' phones get the new files.
5. Own car photos: put images in an images/ folder and add src:'images/xyz.jpg' to the PH entries in app.js.
