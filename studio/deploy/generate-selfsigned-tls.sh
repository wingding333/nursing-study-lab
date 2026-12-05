#!/bin/sh
# For a closed/offline install only (a home network, a single trusted group with no public DNS name).
# Produces a self-signed cert good for 825 days. Every device that connects will need to be told to
# trust this cert manually — there is no way around that without a real CA-issued certificate, which is
# what you should use instead for anything reachable from the open internet (e.g. via Let's Encrypt/
# certbot against a real domain name). Passkey/WebAuthn registration is also fussier about self-signed
# certs and bare hostnames than ordinary browsing is — test sign-in from each device you expect to use
# before relying on this for anything real.
set -eu
OUT_DIR="${1:?usage: generate-selfsigned-tls.sh OUTPUT_DIR HOSTNAME}"
HOSTNAME="${2:?usage: generate-selfsigned-tls.sh OUTPUT_DIR HOSTNAME}"
mkdir -p "$OUT_DIR"
openssl req -x509 -newkey rsa:4096 -sha256 -days 825 -nodes \
  -keyout "$OUT_DIR/privkey.pem" -out "$OUT_DIR/fullchain.pem" \
  -subj "/CN=$HOSTNAME" -addext "subjectAltName=DNS:$HOSTNAME"
chmod 600 "$OUT_DIR/privkey.pem"
echo "wrote $OUT_DIR/fullchain.pem and $OUT_DIR/privkey.pem for CN=$HOSTNAME"
echo "set STUDIO_TLS_DIR=$OUT_DIR and STUDIO_RP_ID=$HOSTNAME / STUDIO_ORIGIN=https://$HOSTNAME in deploy/.env"
