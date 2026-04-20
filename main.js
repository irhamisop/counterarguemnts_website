function checkAnswers() {
    let score = 0;
    let total = 5;

    // Correct Answers
    const answers = {
        q1: 'B',
        q2: 'C',
        q3: 'far enough', // "does not go far enough"
        q4: 'strong', // "sign of a strong writer"
        q5: 'False'
    };

    // Evaluate Q1
    const q1Options = document.getElementsByName('q1');
    let q1Val = '';
    for(let opt of q1Options) { if(opt.checked) q1Val = opt.value; }
    const q1Feedback = document.querySelectorAll('.question')[0].querySelector('.feedback');
    if(q1Val === answers.q1) {
        q1Feedback.textContent = "✓ Correct! There are two main ways.";
        q1Feedback.className = "feedback correct";
        score++;
    } else {
        q1Feedback.textContent = "✗ Incorrect. The correct answer is B.";
        q1Feedback.className = "feedback incorrect";
    }

    // Evaluate Q2
    const q2Options = document.getElementsByName('q2');
    let q2Val = '';
    for(let opt of q2Options) { if(opt.checked) q2Val = opt.value; }
    const q2Feedback = document.querySelectorAll('.question')[1].querySelector('.feedback');
    if(q2Val === answers.q2) {
        q2Feedback.textContent = "✓ Correct! Respect makes your argument professional.";
        q2Feedback.className = "feedback correct";
        score++;
    } else {
        q2Feedback.textContent = "✗ Incorrect. The correct answer is C.";
        q2Feedback.className = "feedback incorrect";
    }

    // Evaluate Q3
    const q3Val = document.getElementById('q3').value.trim().toLowerCase();
    const q3Feedback = document.querySelectorAll('.question')[2].querySelector('.feedback');
    if(q3Val === answers.q3.toLowerCase()) {
        q3Feedback.textContent = "✓ Correct!";
        q3Feedback.className = "feedback correct";
        score++;
    } else {
        q3Feedback.textContent = `✗ Incorrect. The missing phrase is "${answers.q3}".`;
        q3Feedback.className = "feedback incorrect";
    }

    // Evaluate Q4
    const q4Val = document.getElementById('q4').value.trim().toLowerCase();
    const q4Feedback = document.querySelectorAll('.question')[3].querySelector('.feedback');
    if(q4Val === answers.q4.toLowerCase()) {
        q4Feedback.textContent = "✓ Correct!";
        q4Feedback.className = "feedback correct";
        score++;
    } else {
        q4Feedback.textContent = `✗ Incorrect. The missing word is "${answers.q4}".`;
        q4Feedback.className = "feedback incorrect";
    }

    // Evaluate Q5
    const q5Options = document.getElementsByName('q5');
    let q5Val = '';
    for(let opt of q5Options) { if(opt.checked) q5Val = opt.value; }
    const q5Feedback = document.querySelectorAll('.question')[4].querySelector('.feedback');
    if(q5Val === answers.q5) {
        q5Feedback.textContent = "✓ Correct! It is unethical to suppress alternative claims.";
        q5Feedback.className = "feedback correct";
        score++;
    } else {
        q5Feedback.textContent = "✗ Incorrect. The statement is False.";
        q5Feedback.className = "feedback incorrect";
    }

    // Show Results Summary
    const resultsBox = document.getElementById('quiz-results');
    resultsBox.style.opacity = '1';
    
    if(score === total) {
        resultsBox.innerHTML = `🌟 Perfect Score! ${score} / ${total} 🌟<br><span style="font-size: 1rem; color: #a5d6a7; font-family: 'Outfit';">You have mastered counterarguments!</span>`;
    } else if(score >= 3) {
        resultsBox.innerHTML = `Great Job! ${score} / ${total}<br><span style="font-size: 1rem; color: #a5d6a7; font-family: 'Outfit';">Review the incorrect answers and you'll get it next time.</span>`;
    } else {
        resultsBox.innerHTML = `Score: ${score} / ${total}<br><span style="font-size: 1rem; color: #a5d6a7; font-family: 'Outfit';">Don't worry, re-read the lesson above and try again!</span>`;
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
