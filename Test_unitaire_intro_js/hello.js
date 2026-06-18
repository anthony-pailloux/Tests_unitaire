// Exercice : salutation selon l'heure
// Reçoit un nom et renvoie "Bonjour nom" ou "Bonsoir nom" si l'heure est > 18h

function hello(name) {
    const time = new Date().getHours();

    const salutation = time < 18 ? 'bonjour' : 'bonsoir'
    return `${salutation} ${name} !`
}

module.exports = hello;

