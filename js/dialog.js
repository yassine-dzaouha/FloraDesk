const dialog = document.getElementById('plant-dialog');
const btnAdd = document.getElementById('btn-add');
const btnCancel = document.getElementById('btn-cancel');
const form = document.getElementById("plant-form")

function openAddDialog() {
  form.reset();                                                 
  document.getElementById('dialog-title').textContent = 'Ajouter une plante';
  dialog.showModal();                                   
}

btnAdd.addEventListener('click', ()=>{
  openAddDialog();
});                  
btnCancel.addEventListener('click', () => {
  dialog.close()
});  
