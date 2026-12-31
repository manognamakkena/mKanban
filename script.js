var newButton = document.getElementById('create');
var deleteButton = document.getElementById('trash');
var entryWindow = document.getElementById('entry');
var closeButton = document.getElementById('close');
var submitButton = document.getElementById('submit');

dragElement(document.getElementById("entry"));

function dragElement(element) {
    if (!element) return;

    var initialX = 0;
    var initialY = 0;
    var currentX = 0;
    var currentY = 0;

    const header = document.getElementById('header');
    if (header) {
        header.onmousedown = startDragging;
    }

    function startDragging(e) {
        e.preventDefault();

        initialX = e.clientX;
        initialY = e.clientY;

        document.onmouseup = stopDragging;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e.preventDefault();

        currentX = initialX - e.clientX;
        currentY = initialY - e.clientY;
        initialX = e.clientX;
        initialY = e.clientY;

        element.style.top = (element.offsetTop - currentY) + "px";
        element.style.left = (element.offsetLeft - currentX) + "px";
    }

    function stopDragging() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

newButton.addEventListener('click', () => {
    entryWindow.classList.toggle('hidden');
    entryWindow.classList.toggle('flex');
});

closeButton.addEventListener('click', () => {
    entryWindow.classList.toggle('hidden');
})

submitButton.addEventListener('click', () => {
    var taskName = (document.getElementById('name')).innerText;
    print(taskName);
})