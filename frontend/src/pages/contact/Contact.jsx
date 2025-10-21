import React, { useState } from "react";
import "./contact.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPlus,
  FaMinus,
} from "react-icons/fa";

const faqs = [
  {
    question: "What is Kisan LinkedIn?",
    answer:
      "Kisan LinkedIn is an online platform connecting farmers and job-seeking workers for agricultural jobs.",
  },
  {
    question: "Why should I use Kisan LinkedIn?",
    answer:
      "It provides a trusted space to hire or find jobs with verified users and transparent communication.",
  },
  {
    question: "How do I find jobs as a worker?",
    answer:
      "Register as a worker, go to the job section, and apply directly to listings that match your skills.",
  },
  {
    question: "Is registration free?",
    answer:
      "Yes, registration is completely free for both workers and farmers.",
  },
  {
    question: "How are workers paid?",
    answer:
      "Payment is mutually decided between the worker and farmer. The platform does not handle payments directly.",
  },
  {
    question: "What safety measures are taken?",
    answer:
      "We verify profiles and allow users to rate/review each other to ensure safety and trust.",
  },
];

const FAQItem = ({ faq, isOpen, onClick }) => (
  <div className="faq-item">
    <div className="faq-question" onClick={onClick}>
      {isOpen ? (
        <FaMinus className="icon-toggle" />
      ) : (
        <FaPlus className="icon-toggle" />
      )}
      <h4>{faq.question}</h4>
    </div>
    {isOpen && <p className="faq-answer">{faq.answer}</p>}
  </div>
);

const ContactPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="contact-page">
      {/* Contact Info Section */}
      <div className="contact-box">
        <div className="contact-item">
          <FaPhoneAlt className="icon" />
          <div>
            <h4>Call us</h4>
            <p>+91 9654007500</p>
          </div>
        </div>

        <div className="contact-item">
          <FaEnvelope className="icon" />
          <div>
            <h4>Send a message</h4>
            <p>kisanlinkedin@gmail.com</p>
          </div>
        </div>

        <div className="contact-item">
          <FaMapMarkerAlt className="icon" />
          <div>
            <h4>Our address</h4>
            <p>RGUKT Nuzvid, Eluru District, Andhra Pradesh, India - 521202</p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="faq-box">
        <h2>FAQ's</h2>
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            faq={faq}
            isOpen={openIndex === index}
            onClick={() => toggleFAQ(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ContactPage;
