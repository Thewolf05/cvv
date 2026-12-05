const packageButtons =
    document.querySelectorAll(".choose-btn");

const addons =
    document.querySelectorAll(".addon input");

const selectedPackage =
    document.getElementById("selectedPackage");

const totalPrice =
    document.getElementById("totalPrice");

const whatsappBtn =
    document.getElementById("whatsappBtn");


let currentPackage = null;
let currentPrice = 0;


// اختيار الباكدج

packageButtons.forEach(button => {

    button.addEventListener("click", () => {

        packageButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        currentPackage =
            button.dataset.package;

        currentPrice =
            Number(button.dataset.price);

        updateTotal();

        document.querySelector(".order-box")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});


// اختيار الإضافات

addons.forEach(addon => {

    addon.addEventListener("change", () => {

        updateTotal();

    });

});


// حساب السعر

function updateTotal() {

    if (!currentPackage) {

        selectedPackage.textContent =
            "Select a package";

        totalPrice.textContent =
            "0";

        whatsappBtn.disabled =
            true;

        return;
    }


    let total = currentPrice;


    addons.forEach(addon => {

        if (addon.checked) {

            total +=
                Number(addon.dataset.price);

        }

    });


    selectedPackage.textContent =
        currentPackage;

    totalPrice.textContent =
        total.toLocaleString("en-US");

    whatsappBtn.disabled =
        false;

}


// واتساب

whatsappBtn.addEventListener("click", () => {

    if (!currentPackage) {
        return;
    }


    let total = currentPrice;

    let selectedAddons = [];


    addons.forEach(addon => {

        if (addon.checked) {

            total +=
                Number(addon.dataset.price);

            selectedAddons.push(
                addon.dataset.addon
            );

        }

    });


    let addonsText =
        selectedAddons.length > 0
            ? selectedAddons.join(", ")
            : "None";


    const message =

`Hello Abdullah 👋

I want to order a portfolio.

Package: ${currentPackage}
Add-ons: ${addonsText}

Total: ${total} EGP

I would like to discuss the details.`;


    const whatsappNumber =
        "201212742074";


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    window.open(
        whatsappURL,
        "_blank"
    );

});
