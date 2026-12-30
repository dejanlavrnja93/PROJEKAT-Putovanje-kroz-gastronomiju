import { UserService } from "../../services/user.service";

const userService = new UserService();
const loginLink = document.querySelector<HTMLElement>('#login');
const logoutLink = document.querySelector<HTMLElement>('#logout');
const submitButton = document.querySelector<HTMLElement>("#submit");

function setUserLoginState(isLoggedIn: boolean): void {
    if (!loginLink || !logoutLink){
        return;
    }
    if(isLoggedIn) {
        loginLink.style.display = 'none';
        logoutLink.style.display = 'block';
    } else {
        loginLink.style.display = 'block';
        logoutLink.style.display = 'none';
    }
}

function handleLogin(event: Event) {
    event.preventDefault();
    
    const form = document.querySelector("form") as HTMLFormElement;
    const formData = new FormData(form);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    userService.login(username, password)
        .then((user) => {
            localStorage.setItem('username', user.username);
            localStorage.setItem('role', user.role);
            localStorage.setItem('userId', String(user.id));
            setUserLoginState(true);
            if (user.role === 'vodic') {
                window.location.href = "/tours/pages/my-tours/my-tours.html";
            }
        })
        .catch((error) => {
            console.error('Login failed', error.message);
        });
}

function handleLogout(): void {
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    setUserLoginState(false);
}

function checkLoginStatus(): void {
    const username = localStorage.getItem('username');
    setUserLoginState(Boolean(username));
}

if (submitButton) {
    document.querySelector("form")?.addEventListener("submit", handleLogin);
}

const logoutElement = document.querySelector('#logout');
if (logoutElement) {
    logoutElement.addEventListener('click', handleLogout);
}

checkLoginStatus();
