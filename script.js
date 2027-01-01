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
    else {
        element.onmousedown = startDragging;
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
});

submitButton.addEventListener('click', () => {
    var taskName = document.getElementById('name').value;
    var notes = document.getElementById('description').value;

    const workspace = document.getElementById('workspace');

    const newTask = document.createElement('div');
    newTask.classList.add('flex');
    newTask.classList.add('absolute');
    newTask.classList.add('bg-yellow-200');
    newTask.classList.add('w-[10vw]');
    newTask.classList.add('h-[20vh]');
    newTask.classList.add('top-20');
    newTask.classList.add('left-30');
    newTask.classList.add('z-30');
    newTask.classList.add('opacity-90');

    newTask.innerHTML = `<div>${taskName}</div>
                        <br>
                        <div>${notes}</div>`;

    workspace.appendChild(newTask);
    dragElement(newTask);
});