
//Generate Two Random Passwords 15 character long, when the user clicks the button

const generateButton = document.querySelector("#generate-btn");
const inputboxOne = document.querySelector("#inputbox-one");
const inputboxTwo = document.querySelector("#inputbox-two");
const copyBtn = document.querySelector("#copy-btn");
const sliderEl = document.querySelector("#slider");
const numberInput = document.querySelector("#number")
const specialcharInput = document.querySelector("#special-character");

const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q",
    "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k",
    "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3",
    "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+",
    "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"
];

let passwordLength = sliderEl.value;


const generatePassword = () => {
    let allCharacters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q",
        "R", "S", "T", "U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k",
        "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3",
        "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+",
        "=", "{", "[", "}", "]", ",", "|", ":", ";", "<", ">", ".", "?", "/"
    ];

    let password = "";
    let numberAllowed = numberInput.checked;
    let specialCharAllowed = specialcharInput.checked;

    if (numberAllowed === false) {
        allCharacters.splice(allCharacters.indexOf("0"), 10);
    }

    if (specialCharAllowed === false) {
        allCharacters = allCharacters.slice(0, allCharacters.indexOf("~"));
    }

    for (let i = 1; i <= passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        password += allCharacters[randomIndex];
    }

    return password;
}

generateButton.addEventListener("click", () => {
    inputboxOne.value = generatePassword();
    inputboxTwo.value = generatePassword();
})

const copyToClipboard = (e) => {
    console.log(e.target.value);
    navigator.clipboard.writeText(e.target.value);
    e.target.select()
}


inputboxOne.addEventListener("click", copyToClipboard)
inputboxTwo.addEventListener("click", copyToClipboard)


sliderEl.addEventListener("change", (e) => {
    passwordLength = +e.target.value;
    document.querySelector("#password-length").textContent = passwordLength

})
