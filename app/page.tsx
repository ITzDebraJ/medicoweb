"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

type Medicine = {
  name: string
  purpose: string
  dosage: string
  sideEffects: string[]
}

type AnalyzerState = "idle" | "loading" | "result"

export default function HomePage() {
  const [state, setState] = useState<AnalyzerState>("idle")
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  // Mocked results to demonstrate UI
  const results: Medicine[] = useMemo(
    () => [
      {
        name: "Lisinopril 10mg",
        purpose: "Lowers blood pressure and helps protect the heart.",
        dosage: "Take 1 tablet by mouth once daily.",
        sideEffects: ["Dizziness", "Dry cough", "Headache"],
      },
      {
        name: "Metformin 500mg",
        purpose: "Helps control blood sugar levels in type 2 diabetes.",
        dosage: "Take 1 tablet with breakfast and 1 tablet with dinner.",
        sideEffects: ["Nausea", "Upset stomach", "Diarrhea"],
      },
    ],
    [],
  )

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return
    const f = files[0]
    setFile(f)
    const url = URL.createObjectURL(f)
    setPreviewUrl(url)
    setState("loading")
    // Simulate analysis time; replace with real API call
    setTimeout(() => {
      setState("result")
    }, 1600)
  }

  function reset() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
    setFile(null)
    setState("idle")
  }

  return (
    <main className="min-h-dvh bg-background">
      <SiteHeader />

      <Hero
        onGetStarted={() => {
          const el = document.getElementById("analyzer")
          el?.scrollIntoView({ behavior: "smooth", block: "start" })
        }}
      />

      <Features />

      <section id="analyzer" className="mx-auto max-w-5xl px-4 py-12">
        {state === "idle" && <InitialUpload onFilesSelected={handleFiles} />}

        {state === "loading" && <LoadingIndicator message="Analyzing your prescription... This may take a moment." />}

        {state === "result" && (
          <ResultsView
            fileName={file?.name || "uploaded-prescription.jpg"}
            previewUrl={previewUrl}
            medicines={results}
            onReset={reset}
          />
        )}
      </section>

      <Testimonials />

      <PrimaryCTA
        onClick={() => {
          const el = document.getElementById("analyzer")
          el?.scrollIntoView({ behavior: "smooth", block: "start" })
        }}
      />

      <SiteFooter>
        <div className="mx-auto max-w-5xl px-4">
          <Disclaimer />
        </div>
      </SiteFooter>
    </main>
  )
}

/* ==== New sections (modern + elegant) ==== */

function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div aria-hidden className="h-6 w-6 rounded-md bg-primary" />
          <span className="text-sm font-semibold text-foreground">Rx Analyzer</span>
        </div>
        <nav aria-label="Main" className="hidden gap-6 md:flex">
          <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
            Features
          </a>
          <a href="#analyzer" className="text-sm text-muted-foreground hover:text-foreground">
            Analyzer
          </a>
          <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground">
            Testimonials
          </a>
          <a href="mailto:hello@example.com" className="text-sm text-muted-foreground hover:text-foreground">
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="text-pretty text-4xl font-bold text-foreground">Simplifying Your Prescription Management</h1>
          <p className="mt-3 text-balance text-muted-foreground">
            Upload a photo of your prescription and receive an organized breakdown of each medication, dosage, and
            common side effects—all in seconds.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={onGetStarted}
              className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Get Started
            </button>
            <a href="#features" className="text-sm font-medium text-foreground hover:underline">
              Learn more
            </a>
          </div>
          <ul className="mt-6 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <li>• Private, on-device image parsing</li>
            <li>• Clear, human-friendly explanations</li>
            <li>• Works with JPG, PNG, HEIC</li>
            <li>• Mobile-friendly experience</li>
          </ul>
        </div>
        <div className="rounded-lg border bg-card p-4">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-muted">
            {/* illustrative placeholder */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/prescription-image-placeholder.png"
              alt="Prescription preview illustration"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">Example image preview</p>
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-pretty text-3xl font-bold text-foreground">Why you’ll love it</h2>
        <p className="mt-2 text-muted-foreground">Fast, clear, and secure insights about your prescriptions.</p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Prescription Tracking",
            body: "Keep all your prescriptions organized with easy-to-read summaries.",
          },
          {
            title: "Smart Reminders",
            body: "Set up gentle reminders for doses and refills to stay on track.",
          },
          {
            title: "Health Insights",
            body: "Understand purposes and side effects in simple language.",
          },
        ].map((f) => (
          <div key={f.title} className="rounded-lg border bg-card p-5">
            <div className="mb-3 h-8 w-8 rounded-md bg-primary/10 text-primary grid place-items-center">
              <span className="sr-only">{f.title} icon</span>
              <div aria-hidden className="h-3 w-3 rounded-sm bg-primary" />
            </div>
            <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-lg border bg-card p-5">
        <h3 className="text-sm font-semibold text-foreground">Privacy-first</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your uploads remain private. Images are processed securely and aren’t shared. You’re always in control—delete
          your uploaded images and results at any time.
        </p>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-muted">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-pretty text-3xl font-bold text-foreground">Trusted by patients and caregivers</h2>
          <p className="mt-2 text-muted-foreground">Real people, real clarity.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              quote: "I finally understand what each medication does—no more guesswork.",
              name: "Amelia R.",
            },
            {
              quote: "The clean layout makes it easy to explain dosages to my dad.",
              name: "Marcus V.",
            },
            {
              quote: "Took seconds to parse my photo and gave me exactly what I needed.",
              name: "Priya S.",
            },
          ].map((t) => (
            <figure key={t.name} className="rounded-lg border bg-card p-5">
              <blockquote className="text-sm text-foreground">“{t.quote}”</blockquote>
              <figcaption className="mt-3 text-xs text-muted-foreground">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function PrimaryCTA({ onClick }: { onClick: () => void }) {
  return (
    <section className="bg-primary">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 py-10 text-center sm:flex-row sm:text-left">
        <h3 className="text-pretty text-xl font-semibold text-primary-foreground">
          Ready to get clear about your prescriptions?
        </h3>
        <button
          onClick={onClick}
          className="inline-flex items-center rounded-md bg-primary-foreground px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-foreground/40 focus:ring-offset-2"
        >
          Start analyzing
        </button>
      </div>
    </section>
  )
}

function SiteFooter({ children }: { children?: React.ReactNode }) {
  return (
    <footer id="contact" className="border-t bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <div aria-hidden className="h-6 w-6 rounded-md bg-primary" />
            <span className="text-sm font-semibold text-foreground">Rx Analyzer</span>
          </div>
          <nav aria-label="Footer" className="flex gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">
              Features
            </a>
            <a href="#analyzer" className="text-sm text-muted-foreground hover:text-foreground">
              Analyzer
            </a>
            <a href="#testimonials" className="text-sm text-muted-foreground hover:text-foreground">
              Testimonials
            </a>
            <a href="mailto:hello@example.com" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </a>
          </nav>
        </div>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Rx Analyzer. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

/* ==== Existing components updated to semantic tokens only where needed ==== */

function InitialUpload({
  onFilesSelected,
}: {
  onFilesSelected: (files: FileList | null) => void
}) {
  const [isDragging, setIsDragging] = useState(false)
  const inputId = "prescription-upload-input"

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    onFilesSelected(e.dataTransfer.files)
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <h2 className="text-pretty text-3xl font-bold text-foreground">Understand Your Prescription Instantly</h2>
        <p className="mt-2 text-muted-foreground">
          Upload a photo of your prescription to get a detailed breakdown of each medication.
        </p>
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label="Click or drag and drop to upload prescription"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            const el = document.getElementById(inputId) as HTMLInputElement | null
            el?.click()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => {
          const el = document.getElementById(inputId) as HTMLInputElement | null
          el?.click()
        }}
        className={[
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card px-6 py-12 transition-colors",
          isDragging ? "border-primary bg-primary/10" : "border-border hover:border-primary",
        ].join(" ")}
      >
        <CameraIcon className="h-10 w-10 text-primary" />
        <p className="mt-3 text-lg font-medium text-foreground">Click or Drag & Drop to Upload Prescription</p>
        <p className="mt-1 text-sm text-muted-foreground">JPG, PNG or HEIC up to 10MB</p>

        <input
          id={inputId}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => onFilesSelected(e.target.files)}
        />
      </div>

      <div className="mt-6 rounded-lg border bg-card p-4">
        <h3 className="text-sm font-semibold text-foreground">Tips for best results</h3>
        <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-muted-foreground">
          <li>Place your prescription on a well-lit, flat surface.</li>
          <li>Ensure the text is clear and in focus.</li>
          <li>Upload the image to begin the analysis.</li>
        </ul>
      </div>
    </div>
  )
}

function LoadingIndicator({ message }: { message: string }) {
  return (
    <div
      className="mx-auto flex max-w-md flex-col items-center rounded-lg border bg-card px-6 py-10 text-center"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative h-10 w-10">
        <span
          className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"
          aria-hidden
        />
        <span className="sr-only">Analyzing</span>
      </div>
      <p className="mt-4 text-muted-foreground">{message}</p>
    </div>
  )
}

function ResultsView({
  fileName,
  previewUrl,
  medicines,
  onReset,
}: {
  fileName: string
  previewUrl: string | null
  medicines: Medicine[]
  onReset: () => void
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-lg border bg-card p-4">
        <h3 className="text-sm font-semibold text-foreground">Uploaded Prescription</h3>
        <div className="mt-3 flex items-start gap-3">
          <div className="aspect-[4/3] w-40 overflow-hidden rounded-md border bg-muted">
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl || "/placeholder.svg?height=160&width=214&query=prescription%20preview"}
                alt="Uploaded prescription preview"
                className="h-full w-full object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/prescription-image-placeholder.png"
                alt="Prescription placeholder"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{fileName}</p>
            <button
              onClick={onReset}
              className="mt-2 inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Upload another
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border bg-card p-4">
        <h3 className="text-pretty text-2xl font-bold text-foreground">Analysis Complete</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Below is a breakdown of each medication identified in your prescription.
        </p>

        <Accordion type="single" collapsible className="mt-4">
          {medicines.map((m, idx) => (
            <AccordionItem key={m.name + idx} value={`item-${idx}`} className="border-border">
              <AccordionTrigger className="text-left">
                <span className="text-base font-semibold text-foreground">{m.name}</span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 text-sm text-foreground">
                  <div>
                    <span className="font-semibold text-foreground">Purpose: </span>
                    <span className="text-foreground/90">{m.purpose}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Dosage: </span>
                    <span className="text-foreground/90">{m.dosage}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">Common Side Effects:</span>
                    <ul className="mt-1 list-disc pl-5 text-foreground/90">
                      {m.sideEffects.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}

function Disclaimer() {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      Disclaimer: This tool is for informational purposes only and is not a substitute for professional medical advice,
      diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any
      questions you may have regarding a medical condition.
    </p>
  )
}

function CameraIcon({ className }: { className?: string }) {
  // Simple, accessible camera icon (single color to match the palette)
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-label="Camera"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 8a2 2 0 0 1 2-2h2.2a1 1 0 0 0 .8-.4l1-1.2A2 2 0 0 1 11.6 3h.8a2 2 0 0 1 1.6.8l1 1.2a1 1 0 0 0 .8.4H18a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8Z" />
      <circle cx="12" cy="12.5" r="4" />
      <circle cx="18.5" cy="8.5" r="0.5" />
    </svg>
  )
}
