"use client";

import { useId, useMemo, useState } from "react";
import { ScorpioMark } from "@/components/ScorpioMark";
import { Plus } from "lucide-react";

export interface ChatFaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export interface ChatStyleFaqProps {
  id?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  brandSenderName: string;
  brandAvatar?: React.ReactNode;
  items: ChatFaqItem[];
  allowMultiple?: boolean;
  defaultOpenId?: string;
  phoneLabel?: string;
  phoneHref?: string;
}

/** Authentic tilted Scorpio twin-arrow emblem wrapper for FAQ eyebrow & sheet avatar */
function ScorpioEmblem({
  size = 18,
  variant = "brand",
  color = "currentColor",
}: {
  size?: number;
  variant?: "brand" | "mono";
  color?: string;
}) {
  return <ScorpioMark size={size} variant={variant} color={color} />;
}

export function ChatStyleFaq({
  id = "faq",
  eyebrow = "FAQ",
  heading = "Questions businesses ask.",
  subheading,
  brandSenderName,
  brandAvatar,
  items,
  allowMultiple = false,
  defaultOpenId,
  phoneLabel,
  phoneHref,
}: ChatStyleFaqProps) {
  const uid = useId();
  const initialIndex = useMemo(() => {
    if (items.length === 0) return -1;
    if (!defaultOpenId) return 0;
    const found = items.findIndex((item) => item.id === defaultOpenId);
    return found >= 0 ? found : 0;
  }, [defaultOpenId, items]);

  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    initialIndex >= 0 ? [initialIndex] : []
  );

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => {
      const exists = prev.includes(idx);
      if (allowMultiple) {
        return exists ? prev.filter((x) => x !== idx) : [...prev, idx];
      }
      return exists ? [] : [idx];
    });
  };

  return (
    <section
      id={id}
      className="fq-section"
      aria-labelledby={`${id}-title`}
    >
      <div className="al-wrap fq-grid">
        <div>
          <div className="fq-intro">
            <div className="fq-eyebrow">
              <ScorpioEmblem size={20} variant="brand" />
              <span>{eyebrow}</span>
            </div>
            <h2 id={`${id}-title`} className="fq-h2">
              {heading}
            </h2>
            {(subheading || (phoneLabel && phoneHref)) && (
              <p className="fq-sub">
                {subheading}
                {phoneLabel && phoneHref && (
                  <>
                    {" "}
                    <a href={phoneHref} className="fq-phone-inline">
                      {phoneLabel}
                    </a>
                    .
                  </>
                )}
              </p>
            )}
          </div>
        </div>

        <div className="fq-list">
          {items.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const questionId = `${uid}-q${idx}`;
            const answerId = `${uid}-a${idx}`;

            return (
              <div
                key={item.id}
                className="fq"
                data-open={isOpen ? "true" : undefined}
                onClick={(e) => {
                  const target = e.target as HTMLElement | null;
                  if (target?.closest("button") || target?.closest(".fq-sheet")) {
                    return;
                  }
                  toggleIndex(idx);
                }}
              >
                <div className="fq-in">
                  <div className="fq-back" aria-hidden="true" />

                  <div className="fq-sheet-wrap">
                    <div className="fq-sheet-clip">
                      <div
                        id={answerId}
                        role="region"
                        aria-labelledby={questionId}
                        aria-hidden={!isOpen}
                        className="fq-sheet"
                      >
                        <div className="fq-from">
                          <span className="fq-avatar" aria-hidden="true">
                            {brandAvatar || (
                              <ScorpioEmblem size={19} variant="brand" />
                            )}
                          </span>
                          <span>{brandSenderName}</span>
                        </div>
                        <p className="fq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </div>

                  <div className="fq-front-shadow">
                    <span className="fq-cast" aria-hidden="true">
                      <span className="fq-cast-in">
                        <span className="fq-cast-shape" />
                      </span>
                    </span>
                    <h3 className="fq-front">
                      <button
                        id={questionId}
                        type="button"
                        className="fq-btn"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => toggleIndex(idx)}
                      >
                        <span className="fq-num" aria-hidden="true">
                          {item.number}
                        </span>
                        <span className="fq-q">{item.question}</span>
                        <span className="fq-plus" aria-hidden="true">
                          <Plus size={18} strokeWidth={2.2} />
                        </span>
                      </button>
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
