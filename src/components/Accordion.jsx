import { useState } from "react";
import "./style/accordion.css";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { MdOutlineKeyboardArrowUp } from "react-icons/md";
export const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "How do I become a Nike Member?",
      a: "You can join Nike for free by creating an account online or in the Nike app."
    },
    {
      q: "Is Nike Membership free?",
      a: "Yes, Nike Membership is completely free and gives access to exclusive benefits."
    },
    {
      q: "Can I return products bought online?",
      a: "Yes, most items can be returned within 30 days of purchase."
    }
  ];

  return (
    <div className="accordion1">
      <h1>Frequently Asked Questions</h1>

      {faqs.map((item, index) => (
        <div className="accordion-item1" key={index}>
          <button
            className="accordion-title1"
            onClick={() => toggle(index)}
          >
            {item.q} 
            <span>{openIndex === index ? <MdOutlineKeyboardArrowUp />:<MdOutlineKeyboardArrowDown />  }</span>
          </button>

        <div className={`accordion-content1 ${openIndex === index ? "open" : ""}`}>
  <p>{item.a}</p>
</div>

        </div>
      ))}
    </div>
  );
};
