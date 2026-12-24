// Existing installed shortcuts follow device connectivity, without loading Auth here.
const target=new URL('app.html',location.href);if(new URLSearchParams(location.search).has('pwa'))target.searchParams.set('pwa','1');if(navigator.onLine===false){target.searchParams.set('offline','1');target.hash='downloads'}else target.hash='dashboard';location.replace(target.href);
