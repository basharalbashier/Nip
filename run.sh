#!/bin/sh
set -eu

image_name="nip"
port="${PORT:-3000}"

docker build -t "$image_name" .
docker run --rm -p "$port":3000 "$image_name"

bash test_scenario.sh 
