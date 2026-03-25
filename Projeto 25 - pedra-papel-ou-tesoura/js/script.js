const gameContainer = document.querySelector(".container"),
    userResult = document.querySelector(".user_result img"),
    cpuResult = document.querySelector(".cpu_result img"),
    result = document.querySelector(".result"),
    optionImage = document.querySelectorAll(".option_image");

optionImage.forEach((Image, index) => {
    Image.addEventListener("click", (e) => {

        // ativa opção selecionada
        Image.classList.add("active");

        optionImage.forEach((image2, index2) => {
            index !== index2 && image2.classList.remove("active");
        });

        // imagem escolhida pelo usuário
        let imageSrc = e.currentTarget.querySelector("img").src;
        userResult.src = imageSrc;

        // escolha aleatória da CPU
        let randomNumber = Math.floor(Math.random() * 3);

        let cpuImages = ["img/rock.png", "img/paper.png", "img/scissors.png"];
        cpuResult.src = cpuImages[randomNumber];

        let cpuValue = ["R", "P", "S"][randomNumber];
        let userValue = ["R", "P", "S"][index];

        // resultados possíveis
        let outcomes = {
            RR: "Empate",
            RP: "CPU",
            RS: "Você",
            PR: "Você",
            PP: "Empate",
            PS: "CPU",
            SR: "CPU",
            SS: "Empate",
            SP: "Você",
        };

        let outComeValue = outcomes[userValue + cpuValue];

        // mensagem final
        result.textContent =
            userValue === cpuValue
                ? "Deu empate!"
                : `${outComeValue} venceu!!`;
    });
});