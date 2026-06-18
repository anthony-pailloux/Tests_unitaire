/* Faire une fonction getDiscount qui attend un int 'price' et une string 'code',
si le code est 'promo10' on appliquera 10 % sur le prix 
si le code est 'promo20' on appliquera 20 % sur le prix 
si le code n'est pas l'un des 2 on renvois une erreur */

function getDiscount(code, price) {
    if (code === "promo10") 
        return price * 0.9;
    if (code === "promo20") 
        return price * 0.8;
  
    throw new Error("Code promo invalide");
}

module.exports = getDiscount;