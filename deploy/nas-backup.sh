#!/bin/sh
# Резервная копия PostgreSQL на Synology NAS.
# Добавьте в Планировщик задач (Панель управления -> Планировщик задач):
#   Тип: Запланированное задание -> Пользовательский скрипт
#   Пользователь: root
#   Расписание: ежедневно, например 04:00
#   Скрипт: /volume1/docker/test1/deploy/nas-backup.sh
# Копии складываются в deploy/backups/, хранятся последние 14 штук.
set -e
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
    echo "ОШИБКА: .env не найден в $(pwd)."
    exit 1
fi

if docker compose version >/dev/null 2>&1; then
    DC="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
    DC="docker-compose"
else
    echo "ОШИБКА: не найден ни 'docker compose', ни 'docker-compose'."
    exit 1
fi

DB_USER=$(sed -n 's/^DB_USER=//p' .env | tail -n 1)
DB_NAME=$(sed -n 's/^DB_NAME=//p' .env | tail -n 1)
: "${DB_USER:?DB_USER пуст в .env}"
: "${DB_NAME:?DB_NAME пуст в .env}"

mkdir -p backups
TS=$(date +%Y%m%d-%H%M%S)
OUT="backups/db-$TS.sql.gz"

# pg_dump выполняется внутри контейнера db (поставляется с postgres:15-alpine)
$DC exec -T db pg_dump -U "$DB_USER" -d "$DB_NAME" | gzip > "$OUT"
echo "Бэкап создан: $OUT ($(du -h "$OUT" | cut -f1))"

# Храним последние 14 копий
ls -1t backups/db-*.sql.gz 2>/dev/null | tail -n +15 | while read -r f; do
    rm -f "$f"
    echo "Удалена старая копия: $f"
done
