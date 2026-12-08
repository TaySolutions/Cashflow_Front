import { BsFilePdf } from "react-icons/bs";

export default function TemplateHtml1(
  agency = {
    logo: "https://admin.kounouz.travel/uploads/2c8f4dea4c3129e5ca2156e57bd29489dbb12c7b.png",
  },
  transaction
) {
  const handlePrint = () => {
    const iframe = document.getElementById("iframe");

    iframe.contentDocument.body.innerHTML = "";

    const content = generateHTMLContent();
    iframe.contentDocument.write(content);
    iframe.contentWindow.print();
  };

  function generateHTMLContent() {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${Date.now()}</title>
      </head>
      <body>
<img style="display:inline-block; width:7.9in;
          height:11.5in; 
border-radius:10px; vertical-align:top ; margin:auto
          ;" src=${agency.logo} />      </body>
      </html>
    `;
  }
  return (
    <>
      <div style={{ overflow: "hidden", height: 0 }}>
        <iframe id="iframe" title="printFrame" width="100%"></iframe>{" "}
      </div>
      <button
        onClick={handlePrint}
        style={{
          padding: "7px 12px",
          color: "#fff",
          background: "#5a2c3e",
          display: "inline-flex",
          alignItems: "center",
          borderRadius: "3px",
          justifyContent: "space-between",
        }}
      >
        reçu{" "}
        <span style={{ paddingLeft: "5px" }}>
          <BsFilePdf></BsFilePdf>
        </span>
      </button>
    </>
  );
}
