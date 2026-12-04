
"use client";
import React from "react";
import { useState } from "react";
import { useReviewStore } from "@/store/useReviewStore";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./ProductTabs.css";

export default function ProductTabs({ description, productId }) {
  const [activeTab, setActiveTab] = useState("description");
  const [isForm, setIsForm] = useState(false);
  const [isWriren, setIsWriten] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const addItem = useReviewStore((state) => state.addItem);
  const reviews = useReviewStore((state) => state.cartReview);
  const removeItem = useReviewStore((state) => state.removeItem);

  const productReviews = reviews.filter(
    (review) => review.productId === productId,
  );

  const [editingId, setEditingId] = useState(null);
  const updateItem = useReviewStore((state) => state.updateItem);

  return (
    <div className="mt-10 border-t border-gray-200 pt-7 sm:mt-12 sm:pt-8 md:mt-16 md:pt-10">
      <div className="flex justify-center gap-6 sm:gap-10">
        <button
          onClick={() => setActiveTab("description")}
          className={`relative pb-3 text-base transition-colors sm:text-lg ${
            activeTab === "description"
              ? "font-medium text-[#719378]"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          Description
          {activeTab === "description" && (
            <span className="absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 bg-[#719378]" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`relative pb-3 text-base transition-colors sm:text-lg ${
            activeTab === "reviews"
              ? "font-medium text-[#719378]"
              : "text-gray-400 hover:text-gray-700"
          }`}
        >
          Reviews ({productReviews.length})
          {activeTab === "reviews" && (
            <span className="absolute bottom-0 left-1/2 h-[2px] w-8 -translate-x-1/2 bg-[#719378]" />
          )}
        </button>
      </div>

      {isForm && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            onClick={() => {
              setIsForm(false);
              setEditingId(null);
            }}
          />

          <div className="fixed right-0 top-0 z-50 h-full w-full max-w-xl overflow-y-auto bg-white px-5 py-8 shadow-2xl sm:px-8 sm:py-10 md:px-12">
            <button
              onClick={() => {
                setIsForm(false);
                setEditingId(null);
              }}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-lg text-gray-400 transition hover:bg-gray-100 hover:text-black sm:right-6 sm:top-6"
            >
              ✕
            </button>

            <div className="mt-10">
              <span className="text-xs uppercase tracking-[0.2em] text-[#719378] sm:text-sm">
                Share your thoughts
              </span>

              <h3 className="mt-3 text-2xl font-medium text-gray-900 sm:text-3xl">
                Write a review
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Tell us what you think about this product.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const newReview = {
                  id: Date.now(),
                  productId: productId,
                  text: isWriren,
                  name: username,
                  email: email,
                };

                if (editingId !== null) {
                  updateItem(editingId, { text: isWriren });
                } else {
                  addItem(newReview);
                }

                setEditingId(null);
                setIsWriten("");
                setEmail("");
                setUsername("");
                setIsForm(false);
              }}
              className="mt-8 space-y-5 sm:mt-10 sm:space-y-6"
            >
              <textarea
                value={isWriren}
                onChange={(e) => setIsWriten(e.target.value)}
                placeholder="Your review *"
                required
                className="h-40 w-full resize-none rounded-2xl border border-gray-200 bg-gray-50/50 p-4 text-sm outline-none transition focus:border-[#719378] focus:bg-white sm:h-44 sm:p-5"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  disabled={editingId !== null}
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Name *"
                  required
                  className="w-full rounded-full border border-gray-200 bg-gray-50/50 px-5 py-3.5 text-sm outline-none transition focus:border-[#719378] focus:bg-white sm:px-6 sm:py-4"
                />

                <input
                  disabled={editingId !== null}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email *"
                  required
                  className="w-full rounded-full border border-gray-200 bg-gray-50/50 px-5 py-3.5 text-sm outline-none transition focus:border-[#719378] focus:bg-white sm:px-6 sm:py-4"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#719378] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-[#5f7d66] sm:w-auto sm:px-10"
              >
                Submit review
              </button>
            </form>
          </div>
        </>
      )}

      <div className="mx-auto mt-8 max-w-5xl sm:mt-10 md:mt-12">
        {activeTab === "description" ? (
          <div className="max-w-3xl">
            <p className="text-sm leading-7 text-gray-500 sm:text-base sm:leading-8">
              {description}
            </p>
          </div>
        ) : (
          <div>
            <div className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-7">
              <div>
                <span className="text-xs uppercase tracking-[0.18em] text-[#719378] sm:text-sm">
                  Customer reviews
                </span>

                <h3 className="mt-2 text-2xl font-medium text-gray-900 sm:text-3xl">
                  What people are saying
                </h3>
              </div>

              <button
                onClick={() => setIsForm(true)}
                className="w-fit rounded-full border border-gray-300 px-6 py-2.5 text-sm transition hover:border-[#719378] hover:text-[#719378] sm:px-7 sm:py-3"
              >
                Write a review
              </button>
            </div>

            {productReviews.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={24}
                slidesPerView={1}
                className="reviews-swiper mt-7 !pb-12 sm:mt-10"
                breakpoints={{
                  768: {
                    slidesPerView: 2,
                  },
                  1024: {
                    slidesPerView: 3,
                  },
                }}
              >
                {productReviews.map((review) => (
                  <SwiperSlide key={review.id} className="h-auto">
                    <div className="relative h-full rounded-2xl border border-gray-200 bg-white p-5 transition-shadow duration-300 hover:shadow-sm sm:p-7">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8eee9] font-semibold text-[#719378] sm:h-12 sm:w-12">
                          {review.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                          <p className="break-words font-medium text-gray-900">
                            {review.name}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 break-words text-sm leading-7 text-gray-600">
                        {review.text}
                      </p>

                      <div className="absolute right-3 top-3 flex items-center gap-1 sm:right-4 sm:top-4">
                        <button
                          onClick={() => {
                            setEditingId(review.id);
                            setEmail(review.email);
                            setUsername(review.name);
                            setIsForm(true);
                            setIsWriten(review.text);
                          }}
                          aria-label="Edit review"
                          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-[#e8eee9] hover:text-[#719378] sm:h-9 sm:w-9"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
                          </svg>
                        </button>

                        {/* Delete button */}
                        <button
                          onClick={() => removeItem(review.id)}
                          aria-label="Delete review"
                          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-500 sm:h-9 sm:w-9"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d="M3 6h18" />
                            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="py-12 text-center sm:py-16">
                <p className="text-sm text-gray-400">No reviews yet.</p>

                <button
                  onClick={() => setIsForm(true)}
                  className="mt-4 text-sm font-medium text-[#719378] underline underline-offset-4"
                >
                  Be the first to review this product
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
