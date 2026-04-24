import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function DownloadButton() {
  const download = async () => {
    const input = document.getElementById("invoice");

    const canvas = await html2canvas(input, {
      scale: 2, // 🔥 improves quality
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 10, imgWidth, imgHeight);

    pdf.save("invoice.pdf");

    alert("📄 PDF downloaded!");
  };

  return (
    <button
      onClick={download}
      className="w-full bg-green-500 text-white py-3 rounded-xl mt-4"
    >
      Download PDF
    </button>
  );
}