const ageInput = document.querySelector('#age-input')
const submitBtn = document.querySelector('#submit-btn')
const callbackMsg = document.querySelector('#callback-msg')

submitBtn.addEventListener('click', (e) => {
    const age = ageInput.value
    callbackMsg.textContent = age < 18 ? "Voce ainda eh menor de idade" : age >=18 && age <=100 ? "Boa, ja eh maior de idade" : "Irmao, vc ta vivo? sabe usar um celular kkj"
})