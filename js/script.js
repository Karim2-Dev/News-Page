
// Open SideBar 
document.querySelector('#nav-btn').addEventListener('click', e => {
    document.querySelector('.side-bar').style.transform = 'translateX(0)';
    document.querySelector('.back-drop').style.opacity = '100%'
})
// Close SideBar
document.querySelector('.close-sidebar').addEventListener('click', e => {
    document.querySelector('.side-bar').style.transform = 'translateX(100%)';
    document.querySelector('.back-drop').style.opacity = '0';
});