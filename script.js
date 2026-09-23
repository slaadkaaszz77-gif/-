document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault();

    const agreement = document.getElementById("agreement");

    if (!agreement.checked) {
        alert("Пожалуйста, согласитесь с правилами.");
        return;
    }

    alert("Регистрация успешно выполнена!");
});
