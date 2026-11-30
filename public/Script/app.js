// client-side script for the delete confirmation. Kept in the same IIFE
// pattern used in class.
(function () {
  function start() {
    // Delete confirmation: when a Delete button is clicked, Bootstrap opens #deleteModal.
    // Here I read the clicked button's data-* attributes and point the modal's form at
    // /workouts/delete/<id>, so the record is only deleted if the user confirms.
    var modal = document.getElementById('deleteModal');
    if (modal) {
      modal.addEventListener('show.bs.modal', function (event) {
        var button = event.relatedTarget;                 // the button that opened the modal
        var id = button.getAttribute('data-id');
        var title = button.getAttribute('data-title');
        document.getElementById('deleteForm').setAttribute('action', '/workouts/delete/' + id);
        document.getElementById('deleteModalTitle').textContent = '"' + title + '"';
      });
    }
  }
  window.addEventListener('load', start);
})();
