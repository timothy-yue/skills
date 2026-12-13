#!/usr/bin/env bash
# Install the skills in ./skills for Claude Code, Codex, Cursor and Grok.
#
# Skills are placed in two directories:
#   .claude/skills  - read by Claude Code (and Cursor)
#   .agents/skills  - read by Codex, Cursor and Grok
#
# By default each skill is symlinked into ~/.claude/skills and ~/.agents/skills,
# so `git pull` in this repo updates every agent at once.

set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_DIR="$REPO_DIR/skills"
MARKER=".installed-from-skills-repo"

usage() {
  cat <<EOF
Usage: $(basename "$0") [options] [skill ...]

Install skills from $SRC_DIR into .claude/skills and .agents/skills.
With no skill names, every skill is installed.

Options:
  -p, --project DIR   Install into DIR/.claude and DIR/.agents instead of \$HOME
  -c, --copy          Copy skill folders instead of symlinking them
  -f, --force         Replace existing skills of the same name not installed by this script
  -u, --uninstall     Remove skills this script installed
  -n, --dry-run       Print what would happen without changing anything
  -l, --list          List available skills and exit
  -h, --help          Show this help
EOF
}

ROOT="$HOME"
MODE="link"
FORCE=0
UNINSTALL=0
DRY_RUN=0
SELECTED=()

while [ $# -gt 0 ]; do
  case "$1" in
    -p|--project)
      [ $# -ge 2 ] || { echo "error: $1 needs a directory" >&2; exit 2; }
      ROOT="$(cd "$2" && pwd)"; shift 2 ;;
    -c|--copy) MODE="copy"; shift ;;
    -f|--force) FORCE=1; shift ;;
    -u|--uninstall) UNINSTALL=1; shift ;;
    -n|--dry-run) DRY_RUN=1; shift ;;
    -l|--list)
      for d in "$SRC_DIR"/*/; do [ -f "$d/SKILL.md" ] && basename "$d"; done
      exit 0 ;;
    -h|--help) usage; exit 0 ;;
    --) shift; SELECTED+=("$@"); break ;;
    -*) echo "error: unknown option $1" >&2; usage >&2; exit 2 ;;
    *) SELECTED+=("$1"); shift ;;
  esac
done

TARGETS=("$ROOT/.claude/skills" "$ROOT/.agents/skills")

run() {
  if [ "$DRY_RUN" -eq 1 ]; then
    echo "  [dry-run] $*"
  else
    "$@"
  fi
}

# Collect skills to act on.
SKILLS=()
if [ ${#SELECTED[@]} -eq 0 ]; then
  for d in "$SRC_DIR"/*/; do
    [ -f "$d/SKILL.md" ] && SKILLS+=("$(basename "$d")")
  done
else
  for name in "${SELECTED[@]}"; do
    name="${name%/}"
    if [ ! -f "$SRC_DIR/$name/SKILL.md" ]; then
      echo "error: no skill named '$name' in $SRC_DIR" >&2
      exit 1
    fi
    SKILLS+=("$name")
  done
fi

[ ${#SKILLS[@]} -gt 0 ] || { echo "No skills found in $SRC_DIR" >&2; exit 1; }

# True if $1 was installed by this script: a symlink into this repo,
# or a copied folder carrying our marker file.
is_ours() {
  local dest="$1" name="$2"
  if [ -L "$dest" ]; then
    [ "$(readlink "$dest")" = "$SRC_DIR/$name" ]
  else
    [ -f "$dest/$MARKER" ]
  fi
}

installed=0; skipped=0; removed=0

for target in "${TARGETS[@]}"; do
  echo "${target}:"
  if [ "$UNINSTALL" -eq 0 ] && [ ! -d "$target" ]; then
    run mkdir -p "$target"
  fi

  for name in "${SKILLS[@]}"; do
    src="$SRC_DIR/$name"
    dest="$target/$name"
    exists=0
    { [ -e "$dest" ] || [ -L "$dest" ]; } && exists=1

    if [ "$UNINSTALL" -eq 1 ]; then
      if [ "$exists" -eq 1 ] && is_ours "$dest" "$name"; then
        echo "  - $name"
        run rm -rf "$dest"
        removed=$((removed + 1))
      fi
      continue
    fi

    if [ "$exists" -eq 1 ]; then
      if [ "$MODE" = "link" ] && [ -L "$dest" ] && is_ours "$dest" "$name"; then
        echo "  = $name (already linked)"
        continue
      fi
      if ! is_ours "$dest" "$name" && [ "$FORCE" -eq 0 ]; then
        echo "  ! $name exists and was not installed by this script; skipping (use --force)"
        skipped=$((skipped + 1))
        continue
      fi
      run rm -rf "$dest"
    fi

    if [ "$MODE" = "link" ]; then
      echo "  + $name -> $src"
      run ln -s "$src" "$dest"
    else
      echo "  + $name (copy)"
      run cp -R "$src" "$dest"
      if [ "$DRY_RUN" -eq 0 ]; then
        printf '%s\n' "$src" > "$dest/$MARKER"
      fi
    fi
    installed=$((installed + 1))
  done
done

echo
if [ "$UNINSTALL" -eq 1 ]; then
  echo "Removed $removed skill install(s)."
else
  echo "Installed $installed, skipped $skipped."
  echo "Claude Code reads .claude/skills; Codex, Cursor and Grok read .agents/skills."
fi
