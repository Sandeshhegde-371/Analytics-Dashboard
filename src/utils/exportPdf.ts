import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const exportToPdf = async (elementId: string, filename: string = 'AutoInsight-Report.pdf') => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Temporarily disable scroll and show everything
  const originalStyle = element.style.height;
  element.style.height = 'auto';
  element.style.overflow = 'visible';

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher scale for better quality
      useCORS: true,
      backgroundColor: window.getComputedStyle(document.body).backgroundColor,
      logging: false,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(filename);
  } catch (error) {
    console.error('PDF Export failed:', error);
  } finally {
    element.style.height = originalStyle;
    element.style.overflow = 'auto';
  }
};
