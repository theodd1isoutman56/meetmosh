(() => {
    if (location.hostname !== 'meet.google.com') return;

        const bar = document.createElement("div");
        bar.textContent='bar';
        bar.style.background='red'
        bar.style.padding='10px'
        bar.style.position='fixed'
        bar.style.top='10px'
        bar.style.boxSizing='border-box';
    bar.style.zIndex='99999';
    bar.style.width='500px';
    bar.style.height='40px';
    document.body.appendChild(bar);
    
})();
