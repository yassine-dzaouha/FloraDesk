const dialog = document.getElementById('plant-dialog');
const btnAdd = document.getElementById('btn-add');
const btnCancel = document.getElementById('btn-cancel');

function openAddDialog() {
  dialog.showModal();                                         
}

btnAdd.addEventListener('click', openAddDialog);
btnCancel.addEventListener('click', () => {
    dialog.close()
});