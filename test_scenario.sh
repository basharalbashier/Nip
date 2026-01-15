#!/usr/bin/env bash

BASE_URL="http://localhost:3000"
JSON_HEADER="Content-Type: application/json"

echo "== Signup users =="

curl -s -X POST "$BASE_URL/signup/email" \
  -H "$JSON_HEADER" \
  -d '{"username":"trump","email":"trump@gmail.com"}'

curl -s -X POST "$BASE_URL/signup/sms" \
  -H "$JSON_HEADER" \
  -d '{"username":"obama","phone":"+1-111-1111"}'

curl -s -X POST "$BASE_URL/signup/email" \
  -H "$JSON_HEADER" \
  -d '{"username":"hillary","email":"hillary@hillary-dyndns.net"}'


echo
echo "== Follow relationships =="

curl -s -X POST "$BASE_URL/follow" \
  -H "$JSON_HEADER" \
  -d '{"follower":"obama","followee":"hillary"}'

curl -s -X POST "$BASE_URL/follow" \
  -H "$JSON_HEADER" \
  -d '{"follower":"obama","followee":"trump"}'

curl -s -X POST "$BASE_URL/follow" \
  -H "$JSON_HEADER" \
  -d '{"follower":"hillary","followee":"trump"}'


echo
echo "== Posting =="

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d '{"author":"trump","content":"I like this Nip thing!"}'

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d '{"author":"obama","content":"I agree"}'

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d "{\"author\":\"trump\",\"content\":\"I'm a goofy goober\"}"

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d "{\"author\":\"obama\",\"content\":\"@trump we're all goofy goobers\"}"


echo
echo "== @trump timeline =="
curl -s "$BASE_URL/timeline/trump" | jq .


echo
echo "== More activity =="

curl -s -X POST "$BASE_URL/follow" \
  -H "$JSON_HEADER" \
  -d '{"follower":"trump","followee":"obama"}'

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d '{"author":"obama","content":"Nip rocks"}'

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d "{\"author\":\"trump\",\"content\":\"@obama that's 1 thing we can agree on\"}"

curl -s -X POST "$BASE_URL/post" \
  -H "$JSON_HEADER" \
  -d '{"author":"hillary","content":"#NipNip Hooray"}'


echo
echo "== All users timelines =="
curl -s "$BASE_URL/timelines" | jq .
