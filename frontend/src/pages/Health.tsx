import { useEffect, useState } from "react"
import { healthCheck } from "../services/api"
import { Loader2 } from "lucide-react"

type Status = "checking" | "ok" | "error"

export default function HealthCheck() {
  const [status, setStatus] = useState<Status>("checking")

  useEffect(() => {
    healthCheck()
      .then((res) => setStatus(res.data.status === "ok" ? "ok" : "error"))
      .catch(() => setStatus("error"))
  }, [])

  return (
    <div className="min-h-screen bg-canvas text-ink flex items-center justify-center px-4 pt-32 pb-24">
      <div className="text-center max-w-md">
        {status === "checking" && (
          <>
            <Loader2 className="w-12 h-12 text-accent animate-spin mx-auto mb-6" aria-hidden="true" />
            <h2 className="font-display font-semibold text-2xl text-ink mb-2">
              Проверка состояния сервиса...
            </h2>
            <p className="text-ink-500">Выполняется запрос к API</p>
          </>
        )}

        {status === "ok" && (
          <>
            <div className="w-20 h-20 bg-accent/10 border border-accent/30 rounded-xl flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl text-accent" aria-hidden="true">✓</span>
            </div>
            <h2 className="font-display font-semibold text-3xl text-ink mb-3">
              Сервис работает
            </h2>
            <p className="text-ink-500 leading-relaxed">
              API доступно и готово к запросам. Сайт функционирует в штатном
              режиме.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-20 h-20 bg-red-50 border border-red-200 rounded-xl flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl text-red-600" aria-hidden="true">✕</span>
            </div>
            <h2 className="font-display font-semibold text-3xl text-ink mb-3">
              Сервис недоступен
            </h2>
            <p className="text-ink-500 leading-relaxed">
              Не удалось связаться с API. Попробуйте обновить страницу позже.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
