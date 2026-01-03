 const modal = document.getElementById("produto-modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");

  document.querySelectorAll(".produtos-lista li").forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const title = item.querySelector("p");

      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTitle.textContent = title.textContent;

      modal.classList.remove("hidden");
    });
  });

  document.querySelector(".modal-close").onclick = () => {
    modal.classList.add("hidden");
  };

  document.querySelector(".modal-overlay").onclick = () => {
    modal.classList.add("hidden");
  };

  // --- WhatsApp order functionality ---
  const whatsappPhone = '5511932053581'; // Número no formato internacional sem +

  function sendWhatsAppMessage(message) {
    const url = `https://api.whatsapp.com/send?phone=${whatsappPhone}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  }

  // Header 'Faça um pedido' button
  const contatoBtn = document.getElementById('Contato');
  if (contatoBtn) {
    contatoBtn.addEventListener('click', () => {
      const message = 'Olá! Gostaria de fazer um pedido. Pode me informar valores e prazos, por favor?';
      sendWhatsAppMessage(message);
    });
  }

  // Modal 'Fazer pedido' button (envia o nome do produto atual)
  const modalActionBtn = document.querySelector('.modal-action');
  if (modalActionBtn) {
    modalActionBtn.addEventListener('click', () => {
      const product = modalTitle.textContent || 'produto';
      const message = `Olá! Gostaria de encomendar: ${product}. Pode confirmar disponibilidade, preço e prazo?`;
      sendWhatsAppMessage(message);
      modal.classList.add('hidden');
    });
  }