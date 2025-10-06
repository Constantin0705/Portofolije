const BP_Mobile = 820;
const $id = (id) => document.getElementById(id);
const isMobile = () => window.matchMedia(`(max-width: ${BP_Mobile}px)`).matches;



/*årstal*/
function setYear() {
    const y = $id('year');
    if (y) y.textContent = String(new Date().getFullYear());    
}

/*burger menu*/
function setupBurgerMenu() {
    const btn = $id('menu-toggle') || $id('menu-knap');
    const menu = $id('menu');
    if (!btn || !menu) return;

    const open = () => {menu.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true');};
    const close = () => {menu.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false');};

    btn.addEventListener('click', () => {
        menu.classList.contains('is-open') ? close() : open();
    });

 /*luk menu ved klikk på lenke*/
    menu.addEventListener('click', (e) => {
        if (e.target.closest('a') && isMobile()) close();
    });

    
}

/* læs mere*/
function setupLæsMere() {
    document.querySelectorAll('.læs-mere').forEach((knap) => {
        knap.addEventListener('click', () => {
            const targetId = knap.getAttribute('aria-controls');
            const felt = $id(targetId);
            if (!felt) return;

            const skjult = felt.hasAttribute('hidden');
            if (skjult) {
                felt.removeAttribute('hidden');
                knap.setAttribute('aria-expanded', 'true');
                knap.textContent = 'Luk';
            } else {
                felt.setAttribute('hidden', '');
                knap.setAttribute('aria-expanded', 'false');
                knap.textContent = 'Læs mere';
            }
           
           
        });
    });
/*sekundær knap i læs mere*/
    document.querySelectorAll('.læs-mere-luk').forEach((knap) => {
        knap.addEventListener('click', () => {
            const targetId = knap.getAttribute('data-target');
            const felt = $id(targetId);
            if (!felt) return;

            felt.setAttribute('hidden', '');

/* primær knap til nulstiling af læs mere*/
        const hoved= document.querySelector(`.læs-mere[aria-controls="${targetId}"]`);
        if (hoved) {
            hoved.textContent = 'Læs mere';
            hoved.setAttribute('aria-expanded', 'false');
            hoved.focus();
        }
        });
    });
}

/*projektmodal*/
function setupProjektModal() {
    let sidstFokuseret = null;
function openModal(modal, åbner) {
    sidstFokuseret = åbner || document.activeElement;
    modal.removeAttribute('hidden');
/*skroll er låst*/
    document.body.classList.add('modal');
    document.body.classList.add('åbn');

    modal.scrollTop = 0;
    document.querySelector('.projekt-detaljer')?.scrollTo(0,0)

    const luk = modal.querySelector('.luk-modal');
    (luk || modal).focus();

    const onEsc = (e) => { if (e.key === 'Escape') closeModal(modal); };
    modal._esc = onEsc;
    document.addEventListener('keydown', onEsc);
}

function closeModal(modal) {
    modal.setAttribute('hidden', '');

/* skroll lås fjernes*/
    document.body.classList.remove('modal');
    document.body.classList.remove('åbn');

    if(modal._esc) {
        document.removeEventListener('keydown', modal._esc);
        modal._esc = null;
    }   

    if  (sidstFokuseret && typeof sidstFokuseret.focus === 'function') {
        sidstFokuseret.focus();
        sidstFokuseret = null;
    }

    const id = modal.getAttribute('id');
    if (id) {
        const åbner = document.querySelector(`.åbn-projekt[aria-controls="${id}"]`);
        if (åbner) åbner.setAttribute('aria-expanded', 'false');
    }
}

/*åbn modal ved klik på projekt*/
    document.querySelectorAll('.åbn-projekt').forEach((knap) => {
        knap.addEventListener('click', () => {
            const targetId = knap.getAttribute('aria-controls');
            const modal = $id(targetId);
            if (!modal) return;
            knap.setAttribute('aria-expanded', 'true');
            openModal(modal, knap);
        });
    });
/*luk modal ved klik på x eller bund-knap*/
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.luk-modal');
        if (!btn) return;
        const modal = btn.closest('.projekt-detaljer');
        if (modal) closeModal(modal);
    });

/*luk ved at klikke på baggrunden*/
    document.querySelectorAll('.projekt-detaljer').forEach((modal) => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

 

    
    }

   document.addEventListener('DOMContentLoaded', () => {
        setYear();
        setupBurgerMenu();
        setupLæsMere();
        setupProjektModal();
    });
           

