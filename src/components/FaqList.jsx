"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
const faqs = [
  {
    question: "When do I receive my order?",
    answer:
      "The shipping day is shown when you place the order and repeated on your order confirmation.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Yes, as long as it has not been shipped. Contact our customer service and we will cancel it for you.",
  },
  {
    question: "When will I receive the invoice?",
    answer:
      "Log in to your account, open your orders and download the invoice from there.",
  },
  {
    question: "Do I need an account to place an order?",
    answer:
      "Yes, you need to log in so we can save your cart, wishlist and orders for you.",
  },
  {
    question: "Is shipping free?",
    answer: "Orders over $500 ship for free.",
  },
];
export default function FaqList() {
    const [openIndex,setopenIndex]=useState(null)
    function toggle(index){
        if(openIndex===index){
            setopenIndex(null)
        }else{
            setopenIndex(index)
        }
    }
  return (
    <div className="space-y-6">
      {faqs.map((item, index) => (
        <div key={index} className="border-b border-gray-200 pb-6">
          <button
            type="button"
            onClick={() => toggle(index)}
            className="flex w-full items-center justify-between text-left"
          >
            <h3 className="font-[Fredoka] text-lg text-gray-800">
              {item.question}
            </h3>
            <ChevronDown
              size={18}
              className={`shrink-0 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>

          {openIndex===index && (
            <p className="mt-3 text-sm leading-7 text-gray-500">
              {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}