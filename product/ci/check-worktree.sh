#!/usr/bin/env bash
# Run from the root of the disposable Atlas CI checkout, not a developer tree.
# Examine names only; never print unexpected names, open files or follow links.
set -eu
shopt -s dotglob nullglob
reject() { echo 'Expected only Git metadata and the Atlas product directory.' >&2; exit 1; }
for entry in *; do
  case "$entry" in .git|product) ;; *) reject ;; esac
done
[[ ! -L product && -d product && ! -L .git && -d .git ]] || reject
