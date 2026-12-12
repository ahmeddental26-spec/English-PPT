var QUESTIONS = [
  {
    "question": "Which kind of infection do antibiotics actually work against?",
    "options": [
      {
        "text": "Bacterial infections"
      },
      {
        "text": "Viral infections",
        "why": "Antibiotics have no effect on viruses, so they will not help with a cold or the flu."
      },
      {
        "text": "Both bacterial and viral infections",
        "why": "This is a very common mix-up, but antibiotics only target bacteria. Viruses are not affected by them."
      },
      {
        "text": "Any illness that comes with a fever",
        "why": "A fever can come from a virus too, and antibiotics do nothing against viruses."
      }
    ],
    "correctIndex": 0,
    "correctBecause": "Antibiotics are effective against bacterial infections only."
  },
  {
    "question": "What is antibiotic resistance?",
    "options": [
      {
        "text": "Your body gets used to antibiotics",
        "why": "It is not your body that changes. It is the bacteria that become resistant."
      },
      {
        "text": "Bacteria become stronger and survive antibiotics"
      },
      {
        "text": "Antibiotics go out of date and stop working",
        "why": "Expiry dates are a different issue. Resistance is about bacteria changing, not the medicine ageing."
      },
      {
        "text": "Viruses turn into bacteria",
        "why": "Viruses and bacteria are different kinds of germs, and one does not turn into the other."
      }
    ],
    "correctIndex": 1,
    "correctBecause": "Resistance happens when bacteria become stronger and survive antibiotics, making infections harder to treat."
  },
  {
    "question": "You were prescribed antibiotics for 7 days, but you feel better after day 3. What should you do?",
    "options": [
      {
        "text": "Stop taking them, you are cured",
        "why": "Feeling better does not mean every bacterium is gone. Stopping early lets the toughest ones survive and come back stronger."
      },
      {
        "text": "Keep the rest for the next time you are ill",
        "why": "Leftover antibiotics may be the wrong medicine or dose for your next illness, and you would have stopped this treatment early too."
      },
      {
        "text": "Finish the full course as prescribed"
      },
      {
        "text": "Give the rest to a friend who is ill",
        "why": "Sharing medication is one of the causes of resistance, and you would also be cutting your own treatment short."
      }
    ],
    "correctIndex": 2,
    "correctBecause": "Always follow the full treatment course you were prescribed."
  },
  {
    "question": "A friend had the same symptoms as you and offers you their leftover antibiotics. What do you do?",
    "options": [
      {
        "text": "Take them, same symptoms means same illness",
        "why": "Similar symptoms can have very different causes, including viruses that antibiotics cannot treat."
      },
      {
        "text": "Take only half the dose to be safe",
        "why": "A smaller dose of the wrong medicine is still misuse, and weak doses help bacteria learn to survive."
      },
      {
        "text": "Say no thanks and ask a healthcare professional"
      },
      {
        "text": "Take them only if they have not expired",
        "why": "The expiry date is not the problem. The medicine was prescribed for someone else and may not suit your illness at all."
      }
    ],
    "correctIndex": 2,
    "correctBecause": "Never share or reuse antibiotics. If you are unsure, ask a healthcare professional."
  },
  {
    "question": "Fact or myth: taking a higher dose of antibiotics makes the infection disappear faster.",
    "options": [
      {
        "text": "Fact",
        "why": "More is not faster. A higher dose than prescribed does not speed up recovery and counts as misuse."
      },
      {
        "text": "Myth"
      }
    ],
    "correctIndex": 1,
    "correctBecause": "It is a myth. Take the dose you were prescribed, no more and no less."
  },
  {
    "question": "Fact or myth: if I take antibiotics regularly, my immune system will become stronger.",
    "options": [
      {
        "text": "Myth"
      },
      {
        "text": "Fact",
        "why": "Antibiotics do not train or strengthen your immune system. Taking them when you do not need them only gives bacteria more chances to become resistant."
      }
    ],
    "correctIndex": 0,
    "correctBecause": "It is a myth. Antibiotics should only be used when they are prescribed."
  },
  {
    "question": "Who discovered penicillin, the first antibiotic, and when?",
    "options": [
      {
        "text": "Louis Pasteur, in 1885",
        "why": "Pasteur was a pioneer in the study of germs, but he did not discover penicillin."
      },
      {
        "text": "Alexander Fleming, in 1928"
      },
      {
        "text": "Marie Curie, in 1903",
        "why": "Marie Curie is famous for her work on radioactivity, not antibiotics."
      },
      {
        "text": "Alexander Fleming, in 1945",
        "why": "Right person, wrong year. 1945 is when Fleming won the Nobel Prize in Medicine for it."
      }
    ],
    "correctIndex": 1,
    "correctBecause": "Alexander Fleming discovered penicillin in 1928."
  },
  {
    "question": "By 2050, how many deaths a year could antimicrobial resistance cause around the world?",
    "options": [
      {
        "text": "Around 100,000",
        "why": "Sadly the projection is far higher than that."
      },
      {
        "text": "Around 1 million",
        "why": "The projection is ten times higher than that."
      },
      {
        "text": "Around 10 million"
      },
      {
        "text": "Around 500 million",
        "why": "That is too high. The real projection is still alarming, though."
      }
    ],
    "correctIndex": 2,
    "correctBecause": "Resistance could cause 10 million deaths a year by 2050."
  },
  {
    "question": "Which of these does NOT cause antibiotic resistance?",
    "options": [
      {
        "text": "Taking antibiotics without a prescription",
        "why": "Self-medicating is one of the main causes of resistance."
      },
      {
        "text": "Sharing your medication with others",
        "why": "Sharing medication is one of the causes of resistance."
      },
      {
        "text": "Using antibiotics for a cold",
        "why": "A cold is caused by a virus, so using antibiotics for it is misuse and feeds resistance."
      },
      {
        "text": "Finishing the full course you were prescribed"
      }
    ],
    "correctIndex": 3,
    "correctBecause": "Following the full prescribed course is exactly what you should do. It helps prevent resistance."
  },
  {
    "question": "You have a cold, which is caused by a virus. What is the wise choice?",
    "options": [
      {
        "text": "Skip the antibiotics and ask a healthcare professional if unsure"
      },
      {
        "text": "Take the antibiotics left over from last time",
        "why": "Antibiotics do not work on viruses, and reusing leftovers is misuse."
      },
      {
        "text": "Ask the pharmacy for the strongest antibiotic",
        "why": "Even the strongest antibiotic cannot treat a virus, and taking one without a prescription drives resistance."
      },
      {
        "text": "Borrow some antibiotics from a friend",
        "why": "Antibiotics do not work on viruses, and sharing medication is one of the causes of resistance."
      }
    ],
    "correctIndex": 0,
    "correctBecause": "Antibiotics cannot treat a cold. Use them only when a healthcare professional prescribes them."
  }
];

// Result message for a score out of 10: below 7, 7 to 8, and 9 or more.
function getResultMessage(score) {
  if (score >= 9) {
    return {
      title: "Wow, well done!",
      body: "You really do understand what antibiotics are and the dangers of misusing them. Now go and spread the word!",
      suggestHome: false,
    };
  }
  if (score >= 7) {
    return {
      title: "So close, you nearly got it!",
      body: "You know your stuff. One more go and you could ace it.",
      suggestHome: false,
    };
  }
  return {
    title: "Good try!",
    body: "You have made a start. Have another look at the info on the home page, then come back and give it another go.",
    suggestHome: true,
  };
}

(function () {
  var index = 0;
  var score = 0;
  var answered = false;
  var total = QUESTIONS.length;

  var quiz = document.getElementById("quiz");
  var result = document.getElementById("result");
  var count = document.getElementById("quiz-count");
  var bar = document.getElementById("progress-bar");
  var card = document.getElementById("quiz-card");
  var title = document.getElementById("question");
  var options = document.getElementById("options");
  var feedback = document.getElementById("feedback");
  var nextWrap = document.getElementById("next-wrap");
  var nextBtn = document.getElementById("next");

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function throwConfetti(big) {
    if (typeof confetti !== "function") return;
    confetti({
      particleCount: big ? 220 : 110,
      spread: big ? 110 : 75,
      origin: { y: 0.65 },
      disableForReducedMotion: true,
    });
  }

  function setProgress() {
    var done = index + (answered ? 1 : 0);
    bar.style.width = (done / total) * 100 + "%";
    bar.parentNode.setAttribute("aria-valuenow", String(done));
  }

  function showQuestion() {
    var q = QUESTIONS[index];
    answered = false;
    count.textContent = "Question " + (index + 1) + " of " + total;
    title.textContent = q.question;
    options.innerHTML = "";
    feedback.innerHTML = "";
    nextWrap.hidden = true;
    nextBtn.textContent = index === total - 1 ? "See my result" : "Next";

    q.options.forEach(function (option, i) {
      var li = el("li");
      var button = el("button", "option");
      button.type = "button";
      button.appendChild(el("span", "", option.text));
      button.addEventListener("click", function () {
        choose(i);
      });
      li.appendChild(button);
      options.appendChild(li);
    });

    card.classList.remove("pop-in");
    void card.offsetWidth;
    card.classList.add("pop-in");
    setProgress();
  }

  function choose(picked) {
    if (answered) return;
    answered = true;
    var q = QUESTIONS[index];
    var buttons = options.querySelectorAll("button");

    // Lock every answer so only one pick counts.
    buttons.forEach(function (button, i) {
      button.disabled = true;
      if (i === q.correctIndex) {
        button.classList.add("is-correct");
        button.appendChild(el("span", "", "\u2713"));
      } else if (i === picked) {
        button.classList.add("is-wrong");
        button.appendChild(el("span", "", "\u2717"));
      }
    });

    if (picked === q.correctIndex) {
      score += 1;
      feedback.appendChild(el("p", "correct pop-in", "Correct!"));
      throwConfetti(false);
    } else {
      var box = el("div", "wrong pop-in");
      box.appendChild(el("h3", "", "Not quite"));
      var why = el("p");
      why.appendChild(el("strong", "", 'You chose "' + q.options[picked].text + '". '));
      why.appendChild(document.createTextNode(q.options[picked].why));
      box.appendChild(why);
      var right = el("p");
      right.appendChild(el("strong", "right", "The right answer: "));
      right.appendChild(document.createTextNode(q.correctBecause));
      box.appendChild(right);
      feedback.appendChild(box);
    }

    nextWrap.hidden = false;
    setProgress();
  }

  function showResult() {
    var message = getResultMessage(score);
    document.getElementById("score").textContent = score + "/" + total;
    document.getElementById("result-title").textContent = message.title;
    document.getElementById("result-body").textContent = message.body;
    var home = document.getElementById("home-link");
    home.textContent = message.suggestHome ? "Read the home page info" : "Back to home";
    home.className = message.suggestHome ? "btn sun" : "btn soft";
    quiz.hidden = true;
    result.hidden = false;
    if (score >= 9) throwConfetti(true);
  }

  nextBtn.addEventListener("click", function () {
    if (index === total - 1) {
      showResult();
      return;
    }
    index += 1;
    showQuestion();
  });

  document.getElementById("restart").addEventListener("click", function () {
    index = 0;
    score = 0;
    result.hidden = true;
    quiz.hidden = false;
    showQuestion();
  });

  showQuestion();
})();
