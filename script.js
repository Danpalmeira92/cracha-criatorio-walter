const { jsPDF } = window.jspdf;

document.getElementById("gerarPDF").addEventListener("click", () => {
  const cracha = document.querySelector(".cracha");

  html2canvas(cracha, { scale: 2 }).then((canvas) => {
    const imgData = canvas.toDataURL("image/png");

    // Espaçamento interno em pixels
    const margin = 10;

    // Tamanho do PDF baseado no canvas + margem
    const pdfWidth = canvas.width + margin * 2;
    const pdfHeight = canvas.height + margin * 2;

    // Cria PDF do tamanho exato do crachá
    const pdf = new jsPDF({
      orientation: pdfWidth > pdfHeight ? "landscape" : "portrait",
      unit: "px",
      format: [pdfWidth, pdfHeight],
    });

    // Adiciona a imagem centralizada com margem
    pdf.addImage(imgData, "PNG", margin, margin, canvas.width, canvas.height);

    // Salva o PDF
    pdf.save("cracha.pdf");
  });
});
