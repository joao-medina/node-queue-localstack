#!/usr/bin/env bash
set -euo pipefail

if [[ -t 1 ]]; then
  bold="$(tput bold 2>/dev/null || true)"
  dim="$(tput dim 2>/dev/null || true)"
  green="$(tput setaf 2 2>/dev/null || true)"
  blue="$(tput setaf 4 2>/dev/null || true)"
  reset="$(tput sgr0 2>/dev/null || true)"
else
  bold=""
  dim=""
  green=""
  blue=""
  reset=""
fi

current_step=0
total_steps=6

section() {
  printf "\n%s%s%s\n" "$bold" "$1" "$reset"
  printf "%s\n" "----------------------------------------"
}

step() {
  current_step=$((current_step + 1))
  printf "\n%s[%d/%d]%s %s\n" "$blue" "$current_step" "$total_steps" "$reset" "$1"
}

run() {
  printf "%s$ %s%s\n" "$dim" "$*" "$reset"
  "$@"
}

section "SQS LocalStack E2E"
printf "This script creates a queue, sends one message, consumes it, and removes the queue.\n"

step "Create or reuse the queue"
run npm run queue:setup

step "Verify the queue exists"
run npm run queue:list

step "Send a test message"
run npm run producer

step "Consume and delete the message"
run npm run worker

step "Delete the queue"
run npm run queue:delete

step "Verify the queue was deleted"
run npm run queue:list

printf "\n%sDone.%s Queue E2E flow completed.\n" "$green" "$reset"
