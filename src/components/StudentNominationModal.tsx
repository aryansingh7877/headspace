"use client"

import React, { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  CheckCircle2,
  Download,
  Eraser,
  Loader2,
  PenTool,
  Printer,
  Send,
  Type,
  X,
} from "lucide-react"

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit"
const DEFAULT_WEB3FORMS_ACCESS_KEY = "963856bb-cd3f-45f7-9ce3-f670bd1535fe"

const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
  DEFAULT_WEB3FORMS_ACCESS_KEY
).trim()

interface StudentNominationModalProps {
  open: boolean
  onClose: () => void
}

const ROLES = [
  "President",
  "Secretary",
  "Treasurer",
  "Event Coordinators",
] as const

const SEMESTERS = [
  "1st Semester",
  "2nd Semester",
  "3rd Semester",
  "4th Semester",
] as const

interface NominationFormData {
  name: string
  usn: string
  semester: string
  role: string
  statementOfIntent: string
  relevantSkills: string
  previousLeadership: string
  typedSignature: string
}

const INITIAL_FORM: NominationFormData = {
  name: "",
  usn: "",
  semester: "",
  role: "",
  statementOfIntent: "",
  relevantSkills: "",
  previousLeadership: "",
  typedSignature: "",
}

export default function StudentNominationModal({
  open,
  onClose,
}: StudentNominationModalProps) {
  const [form, setForm] = useState<NominationFormData>(INITIAL_FORM)
  const [signatureMode, setSignatureMode] = useState<"type" | "draw">("type")
  const [hasDrawnSignature, setHasDrawnSignature] = useState(false)
  const [drawnSignatureDataUrl, setDrawnSignatureDataUrl] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef(false)

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, onClose])

  // Reset error when user edits fields
  const updateField = <K extends keyof NominationFormData>(
    key: K,
    value: NominationFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (errorMsg) setErrorMsg(null)
  }

  // Signature canvas helpers
  const getCanvasPoint = (
    e: React.PointerEvent<HTMLCanvasElement>,
    canvas: HTMLCanvasElement
  ) => {
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    canvas.setPointerCapture(e.pointerId)
    const { x, y } = getCanvasPoint(e, canvas)
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineWidth = 2.4
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.strokeStyle = "#080C0A"
    isDrawingRef.current = true
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const { x, y } = getCanvasPoint(e, canvas)
    ctx.lineTo(x, y)
    ctx.stroke()
    setHasDrawnSignature(true)
    if (errorMsg) setErrorMsg(null)
  }

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return
    isDrawingRef.current = false
    const canvas = canvasRef.current
    if (canvas && hasDrawnSignature) {
      setDrawnSignatureDataUrl(canvas.toDataURL("image/png"))
    }
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasDrawnSignature(false)
    setDrawnSignatureDataUrl("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    if (!form.name.trim()) {
      setErrorMsg("Please enter your full name.")
      return
    }
    if (!form.usn.trim()) {
      setErrorMsg("Please enter your USN / Roll No.")
      return
    }
    if (!form.semester) {
      setErrorMsg("Please select your semester.")
      return
    }
    if (!form.role) {
      setErrorMsg("Please select the role you are applying for.")
      return
    }
    if (!form.statementOfIntent.trim()) {
      setErrorMsg("Please fill out your Statement of Intent.")
      return
    }
    if (signatureMode === "type" && !form.typedSignature.trim()) {
      setErrorMsg("Please enter your signature.")
      return
    }
    if (signatureMode === "draw" && !hasDrawnSignature) {
      setErrorMsg("Please draw your signature or switch to Type Signature.")
      return
    }

    if (signatureMode === "draw" && canvasRef.current) {
      setDrawnSignatureDataUrl(canvasRef.current.toDataURL("image/png"))
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setErrorMsg(
        "Web3Forms access key is not configured yet. Please add VITE_WEB3FORMS_ACCESS_KEY in .env.local, or use Print / Save PDF."
      )
      return
    }

    setErrorMsg(null)
    setIsSubmitting(true)

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `HeadSpace Club Nomination: ${form.role} — ${form.name.trim()} (${form.usn.trim()})`,
        from_name: "HEADSPACE Club Nomination Form",
        name: form.name.trim(),
        usn_or_roll_no: form.usn.trim(),
        semester: form.semester,
        role_applied_for: form.role,
        statement_of_intent: form.statementOfIntent.trim(),
        relevant_skills_experience: form.relevantSkills.trim() || "—",
        previous_leadership_roles: form.previousLeadership.trim() || "—",
        signature_mode: signatureMode === "draw" ? "Hand-drawn (on form)" : "Typed",
        signature:
          signatureMode === "type"
            ? form.typedSignature.trim()
            : "[Hand-drawn signature signed in browser form]",
        submitted_at: new Date().toLocaleString(),
      }

      const controller = new AbortController()
      const timeoutId = window.setTimeout(() => controller.abort(), 15000)

      let response: Response
      try {
        response = await fetch(WEB3FORMS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        })
      } finally {
        window.clearTimeout(timeoutId)
      }

      const rawText = await response.text()
      let result: { success?: boolean; message?: string } | null = null
      try {
        result = JSON.parse(rawText)
      } catch {
        // Non-JSON response (for example, an HTML error/challenge page)
      }

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.message || `Server responded with status ${response.status}`
        )
      }

      setSubmitted(true)
    } catch (err) {
      const isTimeout = err instanceof DOMException && err.name === "AbortError"
      const message = isTimeout
        ? "Request timed out after 15 seconds"
        : err instanceof Error && err.message
        ? err.message
        : "Network error while sending your nomination."
      setErrorMsg(
        `Could not submit your nomination (${message}). Please try again or use Print / Save PDF.`
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePrintForm = () => {
    const printWin = window.open("", "_blank", "width=900,height=1000")
    if (!printWin) return

    const escapeHtml = (str: string) =>
      str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/\n/g, "<br/>")

    const signatureHtml =
      signatureMode === "draw" && drawnSignatureDataUrl
        ? `<img src="${drawnSignatureDataUrl}" alt="Signature" style="max-height:64px;object-fit:contain;" />`
        : `<span style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:20px;">${escapeHtml(form.typedSignature)}</span>`

    const letterheadUrl = `${window.location.origin}/bmsit-letterhead.png`

    printWin.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>HeadSpace Club - Student Nomination Form</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #111; padding: 28px 36px; margin: 0; }
    .header { text-align: center; margin-bottom: 20px; }
    .header img { width: 100%; max-width: 740px; height: auto; display: block; margin: 0 auto 12px; }
    .dept { font-size: 16px; font-weight: 700; margin: 2px 0; }
    .nba { font-size: 13px; color: #333; margin: 2px 0 12px; }
    .title { font-size: 18px; font-weight: 800; text-decoration: underline; margin: 8px 0 18px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    td { border: 1px solid #222; padding: 11px 14px; vertical-align: top; }
    td.label { width: 38%; font-weight: 600; background: #f8faf9; }
    td.value { width: 62%; min-height: 28px; }
    @media print { body { padding: 12px 18px; } }
  </style>
</head>
<body>
  <div class="header">
    <img src="${letterheadUrl}" alt="BMS Institute of Technology & Management" />
    <div class="dept">Department of MCA</div>
    <div class="nba">(Accredited by NBA, New Delhi)</div>
    <div class="title">HeadSpace Club - Student Nomination Form</div>
  </div>
  <table>
    <tr><td class="label">Name</td><td class="value">${escapeHtml(form.name)}</td></tr>
    <tr><td class="label">USN/Roll No.</td><td class="value">${escapeHtml(form.usn)}</td></tr>
    <tr><td class="label">Semester</td><td class="value">${escapeHtml(form.semester)}</td></tr>
    <tr><td class="label">Role Applied For<br/><small>(President/Secretary/Treasurer/Event Coordinators)</small></td><td class="value">${escapeHtml(form.role)}</td></tr>
    <tr><td class="label">Statement of Intent<br/><small>(Why do you want to apply? What skills make you suitable? One initiative you would like to introduce as member of the club)</small></td><td class="value">${escapeHtml(form.statementOfIntent)}</td></tr>
    <tr><td class="label">Relevant Skills/ Experience</td><td class="value">${escapeHtml(form.relevantSkills || "—")}</td></tr>
    <tr><td class="label">Previous Leadership Roles</td><td class="value">${escapeHtml(form.previousLeadership || "—")}</td></tr>
    <tr><td class="label">Signature</td><td class="value">${signatureHtml}</td></tr>
  </table>
</body>
</html>`)
    printWin.document.close()
    printWin.focus()
    setTimeout(() => {
      printWin.print()
    }, 350)
  }

  const handleResetAndClose = () => {
    setIsSubmitting(false)
    setSubmitted(false)
    setForm(INITIAL_FORM)
    setHasDrawnSignature(false)
    setDrawnSignatureDataUrl("")
    setErrorMsg(null)
    onClose()
  }

  if (typeof document === "undefined") return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          data-lenis-prevent
          onClick={onClose}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 sm:backdrop-blur-md p-2.5 sm:p-5 md:p-6 overflow-y-auto font-manrope"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nomination-form-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[94dvh] sm:max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl bg-white text-[#080C0A] shadow-[0_30px_90px_rgba(0,0,0,0.45)] border border-[#062A24]/15 overflow-hidden"
          >
            {/* Top Bar with Premium Hiring Marquee & Quick Actions */}
            <div className="relative flex items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#080B0A] text-white border-b border-[#62E8C5]/20 shrink-0 overflow-hidden">
              <style>{`
                @keyframes hs-hiring-marquee {
                  0% { transform: translate3d(0, 0, 0); }
                  100% { transform: translate3d(-50%, 0, 0); }
                }
                .hs-hiring-track {
                  display: flex;
                  width: max-content;
                  animation: hs-hiring-marquee 18s linear infinite;
                  will-change: transform;
                }
                .hs-hiring-text {
                  background: linear-gradient(90deg, #55E8C7 0%, #FFFFFF 50%, #55E8C7 100%);
                  -webkit-background-clip: text;
                  background-clip: text;
                  -webkit-text-fill-color: transparent;
                  filter: drop-shadow(0 0 14px rgba(98, 232, 197, 0.28));
                }
                @media (prefers-reduced-motion: reduce) {
                  .hs-hiring-track { animation: none !important; }
                }
              `}</style>

              {/* Infinite Marquee Strip with Feathered Edges */}
              <div
                className="flex-1 min-w-0 overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, black 8%, black 92%, transparent 100%)",
                }}
              >
                <div className="hs-hiring-track items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      className="flex items-center shrink-0"
                      aria-hidden={dup === 1 ? "true" : undefined}
                    >
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-4 pr-4 shrink-0"
                        >
                          <span className="hs-hiring-text font-manrope font-extrabold text-xs sm:text-[13px] tracking-[0.22em] uppercase whitespace-nowrap">
                            HEADSPACE CLUB IS HIRING
                          </span>
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#62E8C5] shadow-[0_0_8px_#62E8C5]"
                            aria-hidden="true"
                          />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 relative z-10">
                <a
                  href="/StudentNominationForm.docx"
                  download="HeadSpace_Student_Nomination_Form.docx"
                  aria-label="Download DOCX form"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono font-semibold text-white/90 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#58E8C5]" />
                  <span className="hidden sm:inline">DOCX</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close nomination form"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Form Container */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-4 sm:px-8 py-5 sm:py-7 bg-[#FAFDFC]"
            >
              {/* Official BMSIT Letterhead Banner */}
              <div className="bg-white rounded-2xl border border-[#062A24]/10 p-3.5 sm:p-6 shadow-sm mb-5 sm:mb-6">
                <img
                  src="/optimized/bmsit-letterhead.webp"
                  width="1100"
                  height="266"
                  decoding="async"
                  alt="BMS Institute of Technology & Management — Autonomous Institution Under VTU, Yelahanka, Bengaluru - 560119"
                  className="w-full h-auto object-contain mx-auto max-h-24 sm:max-h-32 select-none"
                />
                <div className="mt-4 pt-4 border-t border-[#062A24]/10 text-center">
                  <p className="text-sm sm:text-base font-bold text-[#080C0A] tracking-tight">
                    Department of MCA
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#080C0A]/65 font-medium mt-0.5">
                    (Accredited by NBA, New Delhi)
                  </p>
                  <h2
                    id="nomination-form-title"
                    className="mt-2.5 text-lg sm:text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-[#062A24]"
                  >
                    HeadSpace Club - Student Nomination Form
                  </h2>
                </div>
              </div>

              {submitted ? (
                /* Confirmation View */
                <div className="bg-white rounded-2xl border border-[#58E8C5]/50 p-6 sm:p-8 text-center shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-[#58E8C5]/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-[#062A24]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#080C0A]">
                    Nomination Submitted!
                  </h3>
                  <p className="text-sm text-[#080C0A]/70 mt-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-bold text-[#080C0A]">{form.name}</span> ({form.usn}). Your nomination for{" "}
                    <span className="font-bold text-[#062A24]">{form.role}</span> has been sent to the HEADSPACE team. You can also print or save a PDF copy of your completed official form below.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrintForm}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#080C0A] hover:bg-[#062A24] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4 text-[#58E8C5]" />
                      <span>Print / Save as PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#062A24]/10 hover:bg-[#062A24]/15 text-[#062A24] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Edit Form</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#080C0A]/15 hover:bg-[#080C0A]/5 text-[#080C0A] text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Done</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Interactive Official Nomination Form */
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMsg && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                      {errorMsg}
                    </div>
                  )}

                  {/* Row 1: Name + USN/Roll No. */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="nom-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1.5"
                      >
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="nom-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm text-[#080C0A] placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nom-usn"
                        className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1.5"
                      >
                        USN / Roll No. <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="nom-usn"
                        type="text"
                        required
                        value={form.usn}
                        onChange={(e) => updateField("usn", e.target.value.toUpperCase())}
                        placeholder="e.g., 1BY24MC001"
                        className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm font-mono text-[#080C0A] placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all"
                      />
                    </div>
                  </div>

                  {/* Row 2: Semester */}
                  <div>
                    <label
                      htmlFor="nom-semester"
                      className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1.5"
                    >
                      Semester <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="nom-semester"
                      required
                      value={form.semester}
                      onChange={(e) => updateField("semester", e.target.value)}
                      className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm text-[#080C0A] focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all"
                    >
                      <option value="">Select Semester</option>
                      {SEMESTERS.map((sem) => (
                        <option key={sem} value={sem}>
                          {sem}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 3: Role Applied For */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-2">
                      Role Applied For{" "}
                      <span className="font-normal normal-case text-[#080C0A]/60">
                        (President / Secretary / Treasurer / Event Coordinators)
                      </span>{" "}
                      <span className="text-red-500">*</span>
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {ROLES.map((role) => {
                        const active = form.role === role
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => updateField("role", role)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                              active
                                ? "bg-[#080C0A] text-[#58E8C5] border-[#080C0A] shadow-md"
                                : "bg-white text-[#080C0A]/80 border-[#062A24]/15 hover:border-[#062A24]/40 hover:bg-[#58E8C5]/10"
                            }`}
                          >
                            {role}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Row 4: Statement of Intent */}
                  <div>
                    <label
                      htmlFor="nom-intent"
                      className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1"
                    >
                      Statement of Intent <span className="text-red-500">*</span>
                    </label>
                    <p className="text-[11.5px] text-[#080C0A]/60 mb-1.5 leading-relaxed">
                      Why do you want to apply? What skills make you suitable? One initiative you would like to introduce as member of the club.
                    </p>
                    <textarea
                      id="nom-intent"
                      required
                      rows={4}
                      value={form.statementOfIntent}
                      onChange={(e) =>
                        updateField("statementOfIntent", e.target.value)
                      }
                      placeholder="Share your motivation, suitability, and one initiative you would introduce..."
                      className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm text-[#080C0A] placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all resize-y"
                    />
                  </div>

                  {/* Row 5: Relevant Skills / Experience */}
                  <div>
                    <label
                      htmlFor="nom-skills"
                      className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1.5"
                    >
                      Relevant Skills / Experience
                    </label>
                    <textarea
                      id="nom-skills"
                      rows={3}
                      value={form.relevantSkills}
                      onChange={(e) =>
                        updateField("relevantSkills", e.target.value)
                      }
                      placeholder="e.g., Podcast hosting, video editing, event management, public speaking, design..."
                      className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm text-[#080C0A] placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all resize-y"
                    />
                  </div>

                  {/* Row 6: Previous Leadership Roles */}
                  <div>
                    <label
                      htmlFor="nom-leadership"
                      className="block text-xs font-bold uppercase tracking-wider text-[#062A24] mb-1.5"
                    >
                      Previous Leadership Roles
                    </label>
                    <textarea
                      id="nom-leadership"
                      rows={2}
                      value={form.previousLeadership}
                      onChange={(e) =>
                        updateField("previousLeadership", e.target.value)
                      }
                      placeholder="Mention any club, class representative, or event coordinator roles held previously (if any)"
                      className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-sm text-[#080C0A] placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all resize-y"
                    />
                  </div>

                  {/* Row 7: Signature */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#062A24]">
                        Signature <span className="text-red-500">*</span>
                      </span>
                      <div className="inline-flex rounded-lg bg-[#062A24]/5 p-0.5 border border-[#062A24]/10">
                        <button
                          type="button"
                          onClick={() => setSignatureMode("type")}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                            signatureMode === "type"
                              ? "bg-[#080C0A] text-[#58E8C5]"
                              : "text-[#080C0A]/65 hover:text-[#080C0A]"
                          }`}
                        >
                          <Type className="w-3 h-3" />
                          <span>Type</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSignatureMode("draw")}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                            signatureMode === "draw"
                              ? "bg-[#080C0A] text-[#58E8C5]"
                              : "text-[#080C0A]/65 hover:text-[#080C0A]"
                          }`}
                        >
                          <PenTool className="w-3 h-3" />
                          <span>Draw</span>
                        </button>
                      </div>
                    </div>

                    {signatureMode === "type" ? (
                      <div className="space-y-2">
                        <input
                          id="nom-signature"
                          type="text"
                          value={form.typedSignature}
                          onChange={(e) =>
                            updateField("typedSignature", e.target.value)
                          }
                          placeholder="Type your full name as your signature"
                          className="w-full rounded-xl border border-[#062A24]/15 bg-white px-3.5 py-2.5 text-lg italic font-serif text-[#080C0A] placeholder:not-italic placeholder:font-sans placeholder:text-sm placeholder:text-[#080C0A]/35 focus:outline-none focus:ring-2 focus:ring-[#58E8C5] focus:border-[#062A24]/40 transition-all"
                        />
                      </div>
                    ) : (
                      <div className="relative rounded-xl border border-dashed border-[#062A24]/25 bg-white overflow-hidden">
                        <canvas
                          ref={canvasRef}
                          width={640}
                          height={140}
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerLeave={handlePointerUp}
                          className="w-full h-32 touch-none cursor-crosshair block"
                        />
                        {!hasDrawnSignature && (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-[#080C0A]/35">
                            Draw your signature here
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="absolute top-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#080C0A]/5 hover:bg-[#080C0A]/10 text-[11px] font-semibold text-[#080C0A]/70 transition-colors cursor-pointer"
                        >
                          <Eraser className="w-3 h-3" />
                          <span>Clear</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Form Actions Footer */}
                  <div className="pt-4 border-t border-[#062A24]/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                    <button
                      type="button"
                      onClick={handlePrintForm}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#062A24]/20 hover:bg-[#062A24]/5 text-xs font-mono font-bold uppercase tracking-wider text-[#062A24] transition-colors cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Print / Save PDF</span>
                    </button>

                    <div className="flex items-center gap-2.5 justify-end">
                      <button
                        type="button"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="px-4 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-[#080C0A]/65 hover:text-[#080C0A] hover:bg-[#080C0A]/5 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#080C0A] hover:bg-[#062A24] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 text-[#58E8C5] animate-spin" />
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5 text-[#58E8C5]" />
                            <span>Submit Nomination</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
