"use client";

import { useState } from "react";
import Link from "next/link";

import {
  FiSearch,
  FiX,
  FiPlus,
  FiMinus,
  FiHelpCircle,
  FiArrowRight,
} from "react-icons/fi";

import Container from "@/components/layout/Container";
import { faqCategories } from "@/data/faq";

export default function FAQContent() {
  const [search, setSearch] = useState("");

  // Only one question can be open at a time.
  const [expandedQuestion, setExpandedQuestion] =
    useState<string | null>(null);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter((item) => {
        const searchableText =
          `${category.title} ${item.question} ${item.answer}`.toLowerCase();

        return searchableText.includes(normalizedSearch);
      }),
    }))
    .filter((category) => category.questions.length > 0);

  const totalResults = filteredCategories.reduce(
    (total, category) => total + category.questions.length,
    0
  );

  // Open the selected question and close the previous one.
  function toggleQuestion(id: string) {
    setExpandedQuestion((current) =>
      current === id ? null : id
    );
  }

  return (
    <section className="section-spacing">
      <Container>

        {/* FAQ Search */}
        <div className="mx-auto mb-10 max-w-2xl">
          <label
            htmlFor="faq-search"
            className="mb-3 block text-center text-sm font-medium"
          >
            What would you like to know?
          </label>

          <div
            data-field-group
            className="flex min-h-14 items-center gap-3 rounded-lg border border-border bg-white px-4 transition-colors focus-within:border-primary"
          >
            <FiSearch
              size={21}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              id="faq-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search frequently asked questions..."
              maxLength={100}
              className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear FAQ search"
                className="grid size-10 shrink-0 place-items-center rounded-lg text-muted hover:bg-mint hover:text-primary"
              >
                <FiX size={19} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-3 text-center text-sm text-muted"
          >
            {normalizedSearch
              ? `${totalResults} matching ${
                  totalResults === 1
                    ? "question"
                    : "questions"
                } found`
              : `${totalResults} frequently asked questions`}
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* FAQ Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="FAQ categories"
              className="rounded-xl border border-border bg-white p-5"
            >
              <h2 className="mb-4 font-heading text-lg font-bold">
                Categories
              </h2>

              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {filteredCategories.map((category) => (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      className="flex min-h-11 items-center justify-between gap-2 rounded-lg bg-background px-3 py-3 text-sm font-medium transition-colors hover:bg-mint hover:text-primary"
                    >
                      {category.title}

                      <span className="rounded-md bg-white px-2 py-1 text-xs text-muted">
                        {category.questions.length}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {totalResults === 0 && (
                <p className="text-sm text-muted">
                  No matching categories.
                </p>
              )}
            </nav>

            {/* Support Card */}
            <div className="rounded-xl bg-mint p-5">
              <FiHelpCircle
                size={28}
                className="mb-3 text-primary"
                aria-hidden="true"
              />

              <h2 className="font-heading text-lg font-bold text-primary-dark">
                Still need help?
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Cannot find the answer you are looking for?
                Visit our contact page.
              </p>

              <Link
                href="/contact"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Contact Support
                <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* FAQ Questions */}
          <div className="min-w-0 space-y-10">
            {totalResults > 0 ? (
              filteredCategories.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  aria-labelledby={`${category.id}-heading`}
                  className="scroll-mt-32"
                >
                  <div className="mb-5">
                    <h2
                      id={`${category.id}-heading`}
                      className="font-heading text-2xl font-bold text-primary-dark"
                    >
                      {category.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {category.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {category.questions.map((item) => {
                      const isExpanded =
                        expandedQuestion === item.id;

                      const buttonId =
                        `faq-button-${item.id}`;

                      const panelId =
                        `faq-panel-${item.id}`;

                      return (
                        <article
                          key={item.id}
                          className={`overflow-hidden rounded-xl border bg-white transition-colors duration-300 ${
                            isExpanded
                              ? "border-primary"
                              : "border-border"
                          }`}
                        >
                          {/* Question Header */}
                          <h3>
                            <button
                              id={buttonId}
                              type="button"
                              aria-expanded={isExpanded}
                              aria-controls={panelId}
                              onClick={() =>
                                toggleQuestion(item.id)
                              }
                              className="flex w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left font-semibold transition-colors hover:text-primary focus-visible:outline-offset-[-3px] md:px-6"
                            >
                              <span className="text-sm md:text-base">
                                {item.question}
                              </span>

                              {/* Plus and Minus Icon */}
                              <span
                                className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-300 ${
                                  isExpanded
                                    ? "bg-primary text-white"
                                    : "bg-mint text-primary"
                                }`}
                              >
                                {isExpanded ? (
                                  <FiMinus
                                    size={18}
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <FiPlus
                                    size={18}
                                    aria-hidden="true"
                                  />
                                )}
                              </span>
                            </button>
                          </h3>

                          {/* Smooth Accordion Animation */}
                          <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            aria-hidden={!isExpanded}
                            inert={!isExpanded}
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                              isExpanded
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="min-h-0 overflow-hidden">
                              <div className="border-t border-border px-5 py-5 text-sm leading-relaxed text-muted md:px-6">
                                {item.answer}
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))
            ) : (

              /* Empty Search Results */
              <div className="rounded-xl border border-border bg-white px-6 py-14 text-center">
                <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-mint text-primary">
                  <FiSearch
                    size={30}
                    aria-hidden="true"
                  />
                </div>

                <h2 className="font-heading text-2xl font-bold">
                  No questions found
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Try another keyword, or contact our support
                  page for more information.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark"
                  >
                    Clear Search
                  </button>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:border-primary hover:text-primary"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}