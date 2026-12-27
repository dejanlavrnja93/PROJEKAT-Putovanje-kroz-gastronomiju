const loginLink = document.querySelector<HTMLElement>('#login');
const logoutLink = document.querySelector<HTMLElement>('#logout');

function setUserLoginState(isLoggedIn: boolean): void {
    if (!loginLink || !logoutLink) {
        return;
    }
    loginLink.style.display = isLoggedIn ? 'none' : 'block';
    logoutLink.style.display = isLoggedIn ? 'block' : 'none';
}

function handleLogout(): void{
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    setUserLoginState(false);
}

function checkLoginStatus(): void{
    const username = localStorage.getItem('username');
    setUserLoginState(Boolean(username));
}

logoutLink?.addEventListener('click', handleLogout);

checkLoginStatus();