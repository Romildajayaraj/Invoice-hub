import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function DownloadButton() {
  const download = () => {
    const input = document.getElementById("invoice");

    html2canvas(input).then((canvas) => {
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0);
      pdf.save("invoice.pdf");
    });
  };

  return (
    <button
  onClick={() => {
    download();
    alert(" Invoice downloaded successfully!");
  }}
  className="w-full bg-green-500 text-white py-3 rounded-xl mt-4 hover:bg-green-600 transition"
>
  ⬇ Download PDF
</button>
  );
}