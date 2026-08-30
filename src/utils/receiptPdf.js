import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Captures a DOM element as a PDF and triggers download.
 * @param {HTMLElement} element - The receipt/card DOM element
 * @param {string} filename - Output filename (e.g. "DYSF-Donation-000001.pdf")
 */
export async function downloadPdf(element, filename) {
  if (!element) return;

  // Temporarily make visible if hidden
  const prevDisplay = element.style.display;
  const prevPosition = element.style.position;
  element.style.display = 'block';
  element.style.position = 'absolute';
  element.style.left = '-9999px';
  element.style.top = '0';

  try {
    const canvas = await html2canvas(element, {
      scale: 2,                  // 2x resolution for sharp text
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    const canvasAspect = canvas.width / canvas.height;
    const pdfAspect = pdfWidth / pdfHeight;

    let imgW = pdfWidth;
    let imgH = pdfWidth / canvasAspect;
    if (imgH > pdfHeight) {
      imgH = pdfHeight;
      imgW = pdfHeight * canvasAspect;
    }

    const offsetX = (pdfWidth - imgW) / 2;
    const offsetY = (pdfHeight - imgH) / 2;

    pdf.addImage(imgData, 'JPEG', offsetX, offsetY, imgW, imgH);
    pdf.save(filename);
  } finally {
    element.style.display = prevDisplay;
    element.style.position = prevPosition;
    element.style.left = '';
    element.style.top = '';
  }
}
