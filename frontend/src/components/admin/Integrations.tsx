import { useEffect, useState, FormEvent } from "react"
import { motion } from "framer-motion"
import { Send, Save, Loader2, Check, AlertTriangle, MessageCircle } from "lucide-react"
import {
  adminGetIntegrations,
  adminUpdateIntegrations,
  adminTestIntegrations,
} from "../../services/api"

/**
 * Вкладка админки «Интеграции»: настройки уведомлений Telegram и WhatsApp.
 * Telegram — реальная отправка при настроенном токене, иначе имитация.
 * WhatsApp — номер для ссылок wa.me с текстом заявки.
 */
export function Integrations({ token }: { token: string }) {
  const [telegramToken, setTelegramToken] = useState("")
  const [telegramChatId, setTelegramChatId] = useState("")
  const [whatsappNumber, setWhatsappNumber] = useState("")
  const [telegramConfigured, setTelegramConfigured] = useState(false)
  const [whatsappConfigured, setWhatsappConfigured] = useState(false)

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [testing, setTesting] = useState(false)
  const [message, setMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(null)

  useEffect(() => {
    let cancelled = false
    adminGetIntegrations(token)
      .then((res) => {
        if (cancelled) return
        setTelegramToken(res.data.telegram_token)
        setTelegramChatId(res.data.telegram_chat_id)
        setWhatsappNumber(res.data.whatsapp_number)
        setTelegramConfigured(res.data.telegram_configured)
        setWhatsappConfigured(res.data.whatsapp_configured)
      })
      .catch(() => {
        if (!cancelled) setMessage({ kind: "err", text: "Не удалось загрузить настройки" })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [token])

  const save = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    try {
      await adminUpdateIntegrations(token, {
        telegram_token: telegramToken.trim(),
        telegram_chat_id: telegramChatId.trim(),
        whatsapp_number: whatsappNumber.trim(),
      })
      setTelegramConfigured(telegramToken.trim() !== "" && telegramChatId.trim() !== "")
      setWhatsappConfigured(whatsappNumber.trim() !== "")
      setMessage({ kind: "ok", text: "Настройки сохранены" })
    } catch (err: unknown) {
      const e2 = err as { response?: { data?: { error?: string } } }
      setMessage({ kind: "err", text: e2.response?.data?.error || "Не удалось сохранить настройки" })
    } finally {
      setSaving(false)
    }
  }

  const test = async () => {
    setTesting(true)
    setMessage(null)
    try {
      const res = await adminTestIntegrations(token)
      const d = res.data
      if (d.ok) {
        setMessage({
          kind: "ok",
          text: d.mode === "sent" ? d.detail || "Тестовое сообщение отправлено" : d.detail || "Имитация отправки",
        })
      } else {
        setMessage({ kind: "err", text: d.detail || "Тест не пройден" })
      }
    } catch {
      setMessage({ kind: "err", text: "Не удалось выполнить тест" })
    } finally {
      setTesting(false)
    }
  }

  if (loading) {
    return <div className="text-center py-16 text-muted" role="status">Загрузка настроек...</div>
  }

  const inputCls =
    "w-full px-4 py-3 bg-canvas border border-line rounded-xl text-ink placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent outline-none text-sm"

  return (
    <motion.form
      onSubmit={save}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 0.72, 0.2, 1] }}
      className="max-w-2xl space-y-6"
    >
      {/* Telegram */}
      <section className="bg-surface border border-line rounded-2xl p-6">
        <div className="flex items-center justify-between gap-3 mb-1">
          <h2 className="font-display font-semibold text-xl text-ink">Telegram</h2>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded border ${
              telegramConfigured
                ? "bg-accent/10 text-accent border-accent/30"
                : "bg-canvas text-muted border-line"
            }`}
          >
            {telegramConfigured ? "Настроен" : "Не настроен"}
          </span>
        </div>
        <p className="text-sm text-ink-500 mb-5 leading-relaxed">
          Новые заявки приходят в чат Telegram. Без настроек уведомления пропускаются.
        </p>
        <div className="space-y-4">
          <label className="block">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted block mb-1.5">
              Токен бота
            </span>
            <input
              type="password"
              value={telegramToken}
              onChange={(e) => setTelegramToken(e.target.value)}
              placeholder="123456789:AAF..."
              autoComplete="off"
              className={inputCls}
            />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted block mb-1.5">
              Chat ID
            </span>
            <input
              value={telegramChatId}
              onChange={(e) => setTelegramChatId(e.target.value)}
              placeholder="-1001234567890"
              className={inputCls}
            />
          </label>
        </div>
      </section>

      {/* WhatsApp */}
      <section className="bg-surface border border-line rounded-2xl p-6">
        <div className="flex items-center justify-between gap-3 mb-1">
          <h2 className="font-display font-semibold text-xl text-ink flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-accent" aria-hidden="true" />
            WhatsApp
          </h2>
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded border ${
              whatsappConfigured
                ? "bg-accent/10 text-accent border-accent/30"
                : "bg-canvas text-muted border-line"
            }`}
          >
            {whatsappConfigured ? "Номер задан" : "Не задан"}
          </span>
        </div>
        <p className="text-sm text-ink-500 mb-5 leading-relaxed">
          Номер используется для ссылок wa.me: клиент открывает WhatsApp с уже готовым текстом заявки.
        </p>
        <label className="block">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted block mb-1.5">
            Номер WhatsApp
          </span>
          <input
            value={whatsappNumber}
            onChange={(e) => setWhatsappNumber(e.target.value)}
            placeholder="+7 (495) 000-00-00"
            className={inputCls}
          />
        </label>
      </section>

      {message && (
        <div
          role="alert"
          className={`p-4 border rounded-xl text-sm flex items-start gap-2 ${
            message.kind === "ok"
              ? "bg-accent/10 border-accent/30 text-accent"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {message.kind === "ok" ? (
            <Check className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          )}
          {message.text}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={saving} className="btn-primary px-6 py-3 text-sm inline-flex items-center gap-2 disabled:opacity-60">
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="w-4 h-4" aria-hidden="true" />
          )}
          Сохранить
        </button>
        <button
          type="button"
          onClick={test}
          disabled={testing}
          className="btn-outline px-6 py-3 text-sm inline-flex items-center gap-2 disabled:opacity-60"
        >
          {testing ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="w-4 h-4" aria-hidden="true" />
          )}
          Тестовое уведомление
        </button>
      </div>
    </motion.form>
  )
}
