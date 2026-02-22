// Lightweight UI helpers for the pages in this workspace.
// - Adds mouseover/focus visual affordances for inputs and the login button.
// - Exposes two global functions (OnChangeOption, ShowTex) in case pages use inline handlers.

(function(){
    document.addEventListener('DOMContentLoaded', function(){
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const btn = document.querySelector('.btn'); // login button in task1.html

        function addHover(el, enterFn, leaveFn){
            if(!el) return;
            el.addEventListener('mouseover', enterFn);
            el.addEventListener('mouseout', leaveFn);
            el.addEventListener('focus', enterFn);
            el.addEventListener('blur', leaveFn);
        }

        addHover(email,
            function(){ email && (email.style.borderColor = '#0b5ed7'); },
            function(){ email && (email.style.borderColor = ''); }
        );

        addHover(password,
            function(){ password && (password.style.borderColor = '#0b5ed7'); },
            function(){ password && (password.style.borderColor = ''); }
        );

        if(btn){
            const originalBg = window.getComputedStyle(btn).backgroundColor;
            addHover(btn,
                function(){ btn.style.backgroundColor = '#084ca8'; },
                function(){ btn.style.backgroundColor = originalBg; }
            );
            btn.addEventListener('keydown', function(e){
                if(e.key === 'Enter' || e.key === ' '){ btn.style.transform = 'translateY(0.5px)'; }
            });
            btn.addEventListener('keyup', function(){ btn.style.transform = ''; });
        }
    });
})();

// Expose small utility functions in the global scope for any inline handlers.
function OnChangeOption(city){
    // defensive: city might be undefined if called improperly
    if(typeof city === 'undefined' || city === null) return;
    alert('You selected: ' + city);
}

function ShowTex(text){
    // simple logging helper used by some inline examples
    console.log(text);
}