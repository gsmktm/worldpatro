#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
flutter create --platforms=android,ios --project-name worldpatro --org org.worldpatro .
flutter pub get
flutter analyze
flutter test