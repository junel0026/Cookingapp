function openRecipe(){

let steps = [
"Step one. Prepare garlic, onion and ginger.",
"Step two. Heat oil in a pan.",
"Step three. Add fish broth and noodles.",
"Step four. Serve with boiled eggs and lime."
];

readSteps(steps);

}

function readSteps(steps){

let speech = new SpeechSynthesisUtterance(steps.join(". "));
speech.rate = 0.9;
speech.pitch = 1;

speechSynthesis.speak(speech);

}