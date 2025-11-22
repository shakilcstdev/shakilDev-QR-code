const handleGenrtaQrCode = () => {
    const url = document.getElementById("url").value.trim();

    if (!url) {
        return alert("provide valid url");
    }

    document.getElementById("url").value = "";
    // document.getElementById("QR-code").innerHTML = "";

    try {
        new QRCode(document.getElementById("QR-code"), {
            text: url,
            width: 200,
            height: 200,
            colorDark: "#000000",
            colorLight: "#ffffff",
        });
    }
    catch (error) {
        console.log('error', error);
    }
}
