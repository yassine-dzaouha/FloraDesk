const dialog = document.getElementById('plant-dialog');
const btnAdd = document.getElementById('btn-add');
const btnCancel = document.getElementById('btn-cancel');
const form = document.getElementById("plant-form");
const nameInput = document.getElementById("name");
const nameSciInput = document.getElementById("sci");
const expoInput = document.getElementById("expo");
const imageInput = document.getElementById("image");

function openAddDialog() {
  form.reset();              
  nameInput.disabled = false;
  nameSciInput.disabled = false;
  expoInput.disabled = false;
  imageInput.disabled = false;                                   
  document.getElementById('dialog-title').textContent = 'Ajouter une plante';
  dialog.showModal();                                   
}

btnAdd.addEventListener('click', ()=>{
  openAddDialog();
});                  
btnCancel.addEventListener('click', () => {
  dialog.close()
});  
