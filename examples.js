"use strict";

// Small, deterministic examples of product decisions. No user data leaves this page.
function mountExample(host, project, lang) {
    const t = (en, fr, es) => ({en, fr, es})[lang];
    const sample = t('Interactive example · Sample data','Exemple interactif · Données fictives','Ejemplo interactivo · Datos ficticios');
    if (project === 'smart-supply-chain') {
        const inputs = [
            [t("Daily demand", "Demande quotidienne", "Demanda diaria"), 1, 100, 32],
            [t("Delivery time in days", "Délai de livraison en jours", "Plazo de entrega en días"), 1, 28, 7],
            [t("Safety stock", "Stock de sécurité", "Stock de seguridad"), 0, 250, 80]
        ];
        host.innerHTML = `
        <div class="example stock-example">
            <small>${sample}</small>
            <h3>${t("When should you reorder?", "Quand faut-il commander ?", "¿Cuándo hay que reponer?")}</h3>
            <div class="stock-columns">
                <div>${inputs.map(([text,min,max,value])=>`
                    <label><span>${text}</span><b>${value}</b>
                        <input type="range" aria-label="${text}" min="${min}" max="${max}" value="${value}">
                    </label>`).join('')}</div>
                <div class="threshold">
                    <span>${t("Reorder point", "Seuil de commande", "Punto de pedido")}</span>
                    <output></output>
                    <div class="stock-bar"><i></i></div>
                    <div class="stock-key">
                        <span>${t('Demand during lead time','Demande pendant le délai','Demanda durante la espera')}</span>
                        <span>${inputs[2][0]}</span>
                    </div>
                </div>
            </div>
        </div>`;
        const controls = [...host.querySelectorAll('input')];
        function recalculate(){
            const [rate,days,reserve] = controls.map(el => {
                el.previousElementSibling.textContent = el.value;
                return el.valueAsNumber;
            });
            const demand=rate*days, total=demand+reserve;
            host.querySelector('output').innerHTML='<strong>'+total+'</strong> '+t('units','unités','unidades');
            host.querySelector('.stock-bar i').style.width = (100*demand/total)+'%';
            const parts=host.querySelectorAll('.stock-key span');
            parts[0].dataset.amount=demand;
            parts[1].dataset.amount=reserve;
        }
        controls.forEach(el=>el.addEventListener('input',recalculate));
        recalculate();
    } else if(project === 'swipewear') {
        const price = t("Too expensive", "Trop cher", "Demasiado caro");
        const style = t("Not my style", "Pas mon style", "No es mi estilo");
        const like = t("I like it", "J’aime", "Me gusta");
        const cases = [
            [like, 'streetwear', t('Favor visually similar pieces in the next search.', 'Privilégier les articles visuellement similaires lors de la prochaine recherche.', 'Priorizar prendas visualmente similares en la próxima búsqueda.')],
            [price, 'vintage', t('Keep the style preference, but look for less expensive options.', 'Conserver la préférence de style et chercher des articles moins chers.', 'Mantener el estilo y buscar opciones más económicas.')],
            [style, 'minimalist', t('Explore a different look without changing the budget.', 'Explorer un autre style sans modifier le budget.', 'Explorar otro estilo sin cambiar el presupuesto.')]
        ];
        host.innerHTML=`
        <div class="example wardrobe">
            <div class="example-tiles" aria-hidden="true">
                <img src="assets/swipewear-streetwear.jpg" alt="">
                <span>→</span><img class="item-example" alt="">
            </div>
            <div>
                <small>${t("Illustrative ranking example", "Simulation de classement", "Ejemplo de clasificación")}</small>
                <h3>${t("What does a swipe mean?", "Que révèle un swipe ?", "¿Qué indica un deslizamiento?")}</h3>
                <div class="reactions">${cases.map(([label])=>'<button type="button">'+label+'</button>').join('')}</div>
                <p aria-live="polite"></p>
            </div>
        </div>`;
        const choices = [...host.querySelectorAll('button')];
        function choose(n){
            const photo=host.querySelector('.item-example');
            photo.src='assets/swipewear-'+cases[n][1]+'.jpg';
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
                photo.animate([{opacity:.45,transform:'translateX(10px) rotate(4deg)'},{opacity:1,transform:'none'}],{duration:300});
            }
            choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(n===i)));
            host.querySelector('p').textContent=cases[n][2];
        }
        choices.forEach((btn,i)=>btn.addEventListener('click',()=>choose(i)));
        choose(1);
    } else if (project === 'car-damage') {
        const image = host.querySelector('svg image');
        const group = image.parentElement;
        const button=document.createElement('button');
        button.type='button';
        button.className='compare';
        const hide=t("View original photo", "Voir la photo d’origine", "Ver foto original");
        const show=t("Show example masks", "Afficher les masques d’exemple", "Mostrar máscaras de ejemplo");
        button.textContent=hide;
        button.onclick=()=>{
            const original=group.classList.toggle('photo-only');
            button.textContent=original?show:hide;
        };
        host.append(button);
    }
}
