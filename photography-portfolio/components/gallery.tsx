"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { photographs } from "@/lib/content"
import { Button } from "@/components/ui/button"

const categories = ["All work", "Landscape", "Portrait", "After dark"] as const

export function Gallery() {
  const [category, setCategory] = useState<string>("All work")
  const [selected, setSelected] = useState<(typeof photographs)[number]>(
    photographs[0]
  )
  const dialog = useRef<HTMLDialogElement>(null)
  const visible = photographs.filter(
    (photo) => category === "All work" || photo.category === category
  )

  return (
    <>
      <div className="gallery-toolbar">
        <div className="filters" role="group" aria-label="Filter photographs">
          {categories.map((item) => (
            <Button
              variant="ghost"
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </Button>
          ))}
        </div>
        <span className="work-count" aria-live="polite">
          {String(visible.length).padStart(2, "0")} photographs
        </span>
      </div>
      <div className="gallery-grid">
        {visible.map((photo) => (
          <figure key={photo.src}>
            <button
              className="photo-open"
              type="button"
              aria-label={`View ${photo.title}`}
              onClick={() => {
                setSelected(photo)
                dialog.current?.showModal()
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 700px) 100vw, 50vw"
              />
              <span className="photo-zoom" aria-hidden="true">
                View photograph ↗
              </span>
            </button>
            <figcaption>
              <div>
                <h3>{photo.title}</h3>
                <p>{photo.note}</p>
              </div>
              <span>{photo.category}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="sample-note">
        A visual sketch of the portfolio. All photographs shown are
        placeholders.
      </p>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="photo-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="lightbox-inner">
          <button
            type="button"
            className="lightbox-close"
            onClick={() => dialog.current?.close()}
            autoFocus
            aria-label="Close photograph"
          >
            Close <span aria-hidden="true">×</span>
          </button>
          <Image
            src={selected.src}
            alt={selected.alt}
            width={selected.width}
            height={selected.height}
            sizes="95vw"
          />
          <p id="photo-title">
            {selected.title} <span>— {selected.category}</span>
          </p>
        </div>
      </dialog>
    </>
  )
}
