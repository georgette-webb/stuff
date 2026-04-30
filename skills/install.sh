#!/usr/bin/env bash
# Install every skill in this folder into ~/.claude/skills/ as a symlink.
# Symlinks mean edits here apply immediately. Use `--copy` for a hard copy instead.

set -euo pipefail

MODE="${1:-link}"
SKILLS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET_DIR="$HOME/.claude/skills"

mkdir -p "$TARGET_DIR"

count=0
for dir in "$SKILLS_DIR"/*/; do
  name="$(basename "$dir")"
  [ -f "$dir/SKILL.md" ] || continue

  target="$TARGET_DIR/$name"
  if [ -e "$target" ] || [ -L "$target" ]; then
    echo "skip   $name (already exists at $target)"
    continue
  fi

  if [ "$MODE" = "--copy" ]; then
    cp -r "$dir" "$target"
    echo "copy   $name"
  else
    ln -s "$dir" "$target"
    echo "link   $name -> $dir"
  fi
  count=$((count + 1))
done

echo
echo "Installed $count skills into $TARGET_DIR"
echo "Start a fresh Claude Code session to load them."
