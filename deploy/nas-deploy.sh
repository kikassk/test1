#!/bin/sh
# Деплой обновлений сайта на Synology NAS.
# Запуск:  cd /volume1/docker/test1 && ./deploy/nas-deploy.sh
set -e
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
    echo "ОШИБКА: .env не найден в $(pwd)."
    echo "Скопируйте deploy/.env в .env (см. DEPLOY-SYNOLOGY.md, раздел 3)."
    exit 1
fi

if docker compose version >/dev/null 2>&1; then
    DC="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
    DC="docker-compose"
else
    echo "ОШИБКА: не найден ни 'docker compose', ни 'docker-compose'."
    echo "Установите/перезапустите Container Manager."
    exit 1
fi

echo "==> git pull"
git pull --ff-only

echo "==> $DC up -d --build"
$DC up -d --build

echo "==> очистка висячих образов"
$DC image prune -f >/dev/null 2>&1 || true

echo "==> статус сервисов"
$DC ps
