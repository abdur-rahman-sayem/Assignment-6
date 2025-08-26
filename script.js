//function for handling intro conditional layout
const header = document.getElementById("header")
const lessonSection = document.getElementById("lesson-section")
const faqSection = document.getElementById("faqs-section")
const bannerSection = document.getElementById("banner-section");

const userFormHandler = () => {
    const userName = document.getElementById("user-name");
    const userCode = document.getElementById("pincode");
    const submitButton = document.getElementById("submit-btn")

    submitButton.addEventListener("click", (e) => {
        e.preventDefault()
        let userNameValue = userName.value;
        let userCodeValue = userCode.value;

        if (userNameValue) {
            if (userCodeValue == 123456) {
                header.style.display = "block";
                lessonSection.style.display = "block"
                faqSection.style.display = "block";
                bannerSection.style.display = "none";
                alert("You Are Successfully Logged In!")
            } else {
                alert("Wrong Password Contact Admin To Get Your Login Code")
            }
        } else {
            alert("Please tell me your name first")
        }
    })
}

const logOutHandler = () => {
    const logoutButton = document.getElementById("logout-btn");
    logoutButton.addEventListener("click", () => {
                 header.style.display = "none";
                lessonSection.style.display = "none"
                faqSection.style.display = "none";
                bannerSection.style.display = "block"
    })
}

const loadLessonButton = () => {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => {

            displayLessonButton(data.data)
        })

}
const removeActiveButton = () => {
    const activeButton = document.getElementsByClassName("active");
    for (button of activeButton) {
        button.classList.remove("active");
    }
}

const loadWordsByLevel = (id) => {

    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(`${url}`)
        .then(res => res.json())
        .then(data => {
            removeActiveButton()
            document.getElementById(`btn-${id}`).classList.add("active")
            displayWords(data.data)
        })
}

const loadWordDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => displayWordDetails(data.data, id))
}

//for speak word
function pronounceWord(worde) {
    const utterance = new SpeechSynthesisUtterance(worde);
    utterance.lang = 'en-EN'; // English
    window.speechSynthesis.speak(utterance);
  }

//************Display element for api************ */


//display word details
const displayWordDetails = (details) => {
    const detailsModal = document.createElement("div");
    document.body.append(detailsModal)
    detailsModal.innerHTML = `
    <dialog id="my_modal_${details.id}" class="modal">
                                <div class="modal-box p-5">
                                    <div class="flex flex-col gap-5 p-3 border rounded-md border-[#422AD510] ">
                                        <div class="font-bold text-[20px] bangla-font ">
                                            ${details.word} (<i class="fa-solid fa-microphone-lines"></i> <span class="bangla-font">${details.pronunciation}</span>)
                                        </div>
                                        <div class="flex flex-col gap-1">
                                            <b class="text-[16px] font-medium">Meaning</b>
                                            <span class="text-[14px] font-medium bangla-font">${details.meaning == null ? "অর্থ পাওয়া যায় নি" : details.meaning}</span>
                                        </div>
                                        <div class="flex flex-col gap-1">
                                            <b class="text-[16px] font-medium">Example</b>
                                            <span class="text-[14px] font-normal">${details.sentence}</span>
                                        </div>
                                        <div class="flex flex-col gap-3">
                                            <b class="text-[16px] font-medium bangla-font">সমার্থক শব্দ গুলো</b>
                                            <div id="word-block-${details.id}" class="flex flex-wrap gap-3">
                                            </div>
                                        </div>
                                    </div>
                                     <div class="modal-action justify-start mt-0">
      <form method="dialog">
        <button class="text-white border border-[#422AD5] px-4 py-2 rounded-md  font-normal bg-[#422AD5]  hover:bg-white duration-700 hover:text-[#422AD5] text-[14px] mt-3 cursor-pointer">Complete Learning</button>
      </form>
    </div>
                                </div>
                            </dialog>
    `
    document.getElementById(`my_modal_${details.id}`).showModal();
    const syWordContainer = document.getElementById(`word-block-${details.id}`)


    details.synonyms.forEach(word => {
        const syWord = document.createElement("div");
        syWord.innerHTML = `
     <span class="text-[14px] font-normal px-3 py-2 bg-[#EDF7FF] rounded-sm">${details.length == 0 ? word.style.display = "none" : word}</span>
    `
        syWordContainer.appendChild(syWord)
    })


}

//display lesson button 
const displayLessonButton = (buttons) => {
    const lessonBtnContainer = document.getElementById("lesson-cotnainer");

    buttons.forEach(button => {

        const lessonButton = document.createElement("div");
        lessonButton.innerHTML = `
    <div id="btn-${button.level_no}" onclick="loadWordsByLevel(${button.level_no})" class="flex items-center gap-2 text-[#422AD5] border border-[#422AD5] px-4 py-2 rounded-md text-[12px] font-medium hover:bg-[#422AD5] duration-700 hover:text-white cursor-pointer">
                        <i class="fa-solid fa-book-open"></i>
                        <span>${button.lessonName}</span>
                    </div>
    `;

        lessonBtnContainer.appendChild(lessonButton);
    });



}


//display words
const displayWords = (words) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = ""


    if (words.length === 0) {

        wordContainer.innerHTML = `
        <div class="col-span-full flex items-center justify-center gap-3 py-8 flex-col">
                        <img class="w-[90px]" src="assets/alert-error.png" alt="">
                        <span class="bangla-font text-[13px] text-[#79716B] text-center">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</span>
                        <h2 class="font-medium text-[28px]">নেক্সট Lesson এ যান</h2>
                    </div> 
                    
        `

    } else {

        words.forEach(word => {
            const wordCard = document.createElement("div");
            
            wordCard.innerHTML = `
          <div class="flex flex-col bg-white p-4 py-6 rounded-md">
                        <div class="flex flex-col items-center justify-center gap-3 mb-8">
                            <h3 class="font-bold text-[24px]">${word.word}</h3>
                            <b class="font-medium text-[14px]">Meaning /Pronounciation</b>
                            <h4 class="bangla-font font-semibold text-[20px] bangla-font">${word.meaning == null ? "অর্থ নেই" : word.meaning}/<span
                                    class="ms-2 bangla-font ">${word.pronunciation}</span></h4>
                        </div>
                        <div class="flex justify-between">
                            <button class="w-[45px] h-[45px] rounded-sm bg-[#1A91FF10] cursor-pointer"
                                onclick="loadWordDetails(${word.id})">
                                <i class="fa-solid fa-circle-question"></i>
                            </button>
                            <button class="w-[45px] h-[45px] rounded-sm bg-[#1A91FF10] cursor-pointer" onclick="pronounceWord('${word.word}')">
                                <i class="fa-solid fa-volume-high"></i>
                            </button>
                        </div>
                    </div>
        `
            wordContainer.append(wordCard);
        })
    }
 

}


userFormHandler()
logOutHandler()
loadLessonButton()
