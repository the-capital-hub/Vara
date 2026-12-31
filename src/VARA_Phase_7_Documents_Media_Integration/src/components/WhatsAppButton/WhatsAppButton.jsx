import React from "react";
import { SiWhatsapp } from "react-icons/si";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "919585051952";

  const message = encodeURIComponent(
    "Hello VARA, I would like to discuss a project."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="vara-whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VARA on WhatsApp"
    >
      <span className="vara-whatsapp-tooltip">
        Let's Discuss Your Project
      </span>

      <SiWhatsapp size={25} />

    </a>
  );
};

export default WhatsAppButton;