import React, { useState } from "react";
import "./FAQ.css"; // We'll add CSS below

function FAQ() {
  const faqs = [
    {
      question: "📚 How can I donate a book?",
      answer: "Login and go to the 'Donate Book' section from the main menu.",
    },
    {
      question: "📖 How do I request a book?",
      answer: "Login and navigate to the 'Request Book' section to search and request.",
    },
    {
      question: "💰 Is it free to use?",
      answer: "Yes, our platform is completely free for all users.",
    },
    {
      question: "📦 Can I donate multiple books?",
      answer: "Absolutely! You can donate as many books as you'd like.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">❓ Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? "active" : ""}`}
            onClick={() => toggleFAQ(index)}
          >
            <div className="faq-question">{faq.question}</div>
            {activeIndex === index && <div className="faq-answer">{faq.answer}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
