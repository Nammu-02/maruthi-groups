
const companyURL = "http://127.0.0.1:5500/company.html";

const qrContainer = document.getElementById("qrcode");

new QRCode(qrContainer, {
    text: companyURL,
    width: 250,
    height: 250,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
});

function downloadQR() {

    const canvas = qrContainer.querySelector("canvas");

    if (canvas) {
        const link = document.createElement("a");

        link.download = "MARUTHI-GROUPS-QR.png";
        link.href = canvas.toDataURL("image/png");

        link.click();
    }
}
