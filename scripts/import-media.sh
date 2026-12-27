#!/usr/bin/env bash
# One-time import of the media files from the previous (Lovable) hosting.
set -euo pipefail
get() { mkdir -p "$(dirname "$1")"; [ -s "$1" ] || curl -fsSL --retry 3 -o "$1" "$2"; }
get public/media/qbi-circle-white.png "https://qbirecords.com/__l5e/assets-v1/9350f398-2960-4125-9d10-8143183c1282/qbi-circle-white.png"
get public/media/qbi-wordmark-white.png "https://qbirecords.com/__l5e/assets-v1/5a5585d8-17ad-4463-9fef-56d9ce3931c6/qbi-wordmark-white.png"
get public/media/partners/berklee.png "https://qbirecords.com/__l5e/assets-v1/70084239-78cb-4f9b-833a-7a8a140eabe9/berklee.png"
get public/media/schools/arjaus.svg "https://qbirecords.com/__l5e/assets-v1/099b5086-a2e0-4339-b7cf-6bc85c504abf/arjaus.svg"
get public/media/schools/tec-monterrey.svg "https://qbirecords.com/__l5e/assets-v1/a0727961-d369-4656-879b-3d9f5328f106/tec-monterrey.svg"
get public/media/schools/hkbu.svg "https://qbirecords.com/__l5e/assets-v1/622914d5-1630-4a8d-b470-e1ae7657c4cc/hkbu.svg"
get public/media/schools/trinity-college.svg "https://qbirecords.com/__l5e/assets-v1/a0f16dbc-2e36-4bea-89ca-4a88fbe76985/trinity-college.svg"
get public/media/team/sir-fraktal.jpg "https://qbirecords.com/__l5e/assets-v1/13fc0a94-e015-4a90-97ff-6810a0a15c4f/sir-fraktal.jpg"
get public/media/team/julia-marro.png "https://qbirecords.com/__l5e/assets-v1/7e625d0b-d398-4c94-92df-83a368ad611b/julia-marro.png"
get public/media/team/tin-yan-chan.png "https://qbirecords.com/__l5e/assets-v1/9343925b-f030-433b-b2da-d58e2cc3a25d/tin-yan-chan.png"
get public/media/team/marcos-cantun.png "https://qbirecords.com/__l5e/assets-v1/f48dd545-3519-4946-909a-390607c6adac/marcos-cantun.png"
get public/media/team/max-nunes.png "https://qbirecords.com/__l5e/assets-v1/27f1436c-7f92-4ec6-8453-0ab70c3885d8/max-nunes.png"
[ -s public/media/beats/beat-4-trap.mp3 ] || { get tmp-wav/beats/beat-4-trap.wav "https://qbirecords.com/__l5e/assets-v1/829e7a95-5025-416b-bb22-039224f36ea7/beat-4-trap.wav"; mkdir -p public/media/beats; ffmpeg -y -loglevel error -i tmp-wav/beats/beat-4-trap.wav -codec:a libmp3lame -b:a 320k public/media/beats/beat-4-trap.mp3; }
[ -s public/media/beats/beat-1-boom-bap.mp3 ] || { get tmp-wav/beats/beat-1-boom-bap.wav "https://qbirecords.com/__l5e/assets-v1/674d710f-efbc-433b-a921-9b91d049ef99/beat-1-boom-bap.wav"; mkdir -p public/media/beats; ffmpeg -y -loglevel error -i tmp-wav/beats/beat-1-boom-bap.wav -codec:a libmp3lame -b:a 320k public/media/beats/beat-1-boom-bap.mp3; }
[ -s public/media/beats/beat-2-pop-experimental.mp3 ] || { get tmp-wav/beats/beat-2-pop-experimental.wav "https://qbirecords.com/__l5e/assets-v1/881001f4-00c8-4ac0-af9a-fe708890df1a/beat-2-pop-experimental.wav"; mkdir -p public/media/beats; ffmpeg -y -loglevel error -i tmp-wav/beats/beat-2-pop-experimental.wav -codec:a libmp3lame -b:a 320k public/media/beats/beat-2-pop-experimental.mp3; }
[ -s public/media/beats/beat-3-melodic-techno.mp3 ] || { get tmp-wav/beats/beat-3-melodic-techno.wav "https://qbirecords.com/__l5e/assets-v1/d3e05341-a49a-4034-81a6-7f54c88f4044/beat-3-melodic-techno.wav"; mkdir -p public/media/beats; ffmpeg -y -loglevel error -i tmp-wav/beats/beat-3-melodic-techno.wav -codec:a libmp3lame -b:a 320k public/media/beats/beat-3-melodic-techno.mp3; }
get src/assets/icons/burger.png "https://studio.qbirecords.com/assets/burger-DoqsoLz3.png"
get src/assets/icons/burger-fries.png "https://studio.qbirecords.com/assets/burger-fries-CnRXGKPs.png"
get src/assets/icons/burger-fries-soda.png "https://studio.qbirecords.com/assets/burger-fries-soda-30w6XVZe.png"
get public/favicon-studio.png "https://studio.qbirecords.com/favicon-studio.png"
rm -rf tmp-wav
